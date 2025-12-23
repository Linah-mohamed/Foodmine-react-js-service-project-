from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
import re
import torch
from transformers import AutoTokenizer, AutoModel
import pickle
import os

app = Flask(__name__)
CORS(app)

# Sample foods data
sample_foods = [
    {"name": "Grilled Chicken Salad", "calories": 250, "protein": 30, "fat": 10, "carbs": 10},
    {"name": "Quinoa Bowl", "calories": 350, "protein": 15, "fat": 12, "carbs": 50},
    {"name": "Salmon Steak", "calories": 400, "protein": 35, "fat": 25, "carbs": 0},
    {"name": "Veggie Stir Fry", "calories": 200, "protein": 8, "fat": 10, "carbs": 25},
    {"name": "Greek Yogurt Parfait", "calories": 300, "protein": 20, "fat": 5, "carbs": 40},
]

# Global variables for model
nn_model = None
embeddings = None
prompts = None
responses = None
tokenizer = None
model = None

def load_model():
    global nn_model, embeddings, prompts, responses, tokenizer, model
    if model is None:
        model_file_path = os.path.join(os.path.dirname(__file__), 'chatbot_model.pkl')
        with open(model_file_path, "rb") as f:
            nn_model, embeddings, prompts, responses, tokenizer, model = pickle.load(f)
        model.eval()

# Encode user input using transformer
def encode(text):
    load_model()
    inputs = tokenizer(text, return_tensors="pt", truncation=True, padding=True)
    with torch.no_grad():
        outputs = model(**inputs)
    return outputs.last_hidden_state[:, 0, :].squeeze().numpy().reshape(1, -1)

@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json()
    message = data.get("message", "").strip()

    if not message:
        return jsonify({"reply": "Please enter a message."})

    # Match nutritional filters from user input
    protein_match = re.search(r"Protein\s*(\d+)", message, re.IGNORECASE)
    calories_exact_match = re.search(r"Calories\s*(\d+)", message, re.IGNORECASE)
    calories_range_match = re.search(r"Calories\s*(\d+)\s*to\s*(\d+)", message, re.IGNORECASE)
    fat_match = re.search(r"Fat\s*(\d+)", message, re.IGNORECASE)

    if protein_match or calories_exact_match or calories_range_match or fat_match:
        query = {}
        if protein_match:
            query["protein"] = {"$lte": int(protein_match.group(1))}
        if fat_match:
            query["fat"] = {"$lte": int(fat_match.group(1))}
        if calories_range_match:
            query["calories"] = {
                "$gte": int(calories_range_match.group(1)),
                "$lte": int(calories_range_match.group(2))
            }
        elif calories_exact_match:
            query["calories"] = {"$lte": int(calories_exact_match.group(1))}

        results = [f for f in sample_foods if 
                   (not protein_match or f.get('protein', 0) <= int(protein_match.group(1))) and
                   (not fat_match or f.get('fat', 0) <= int(fat_match.group(1))) and
                   (not calories_exact_match or f.get('calories', 0) <= int(calories_exact_match.group(1))) and
                   (not calories_range_match or (f.get('calories', 0) >= int(calories_range_match.group(1)) and f.get('calories', 0) <= int(calories_range_match.group(2))))][:5]

        reply_items = []
        for f in results:
            reply_items.append(
                f"{f.get('name', 'Unknown')} - {f.get('calories', '?')} cal, "
                f"{f.get('protein', '?')}g protein, {f.get('carbs', '?')}g carbs, {f.get('fat', '?')}g fat"
            )

        if reply_items:
            return jsonify({"reply": "\n".join(reply_items)})
        else:
            return jsonify({"reply": "No matching food items found."})

    # If no nutrition keywords, check for general recommendations
    if "recommend" in message.lower():
        try:
            foods = sample_foods[:5]  # Use sample foods
            if foods:
                bot_response = "Here are some food recommendations:\n" + "\n".join([f"- {food.get('name', 'Unknown')}: {food.get('calories', '?')} cal" for food in foods])
            else:
                bot_response = "No foods available."
        except Exception as e:
            print("Error fetching foods:", e)
            bot_response = "Sorry, I couldn't fetch recommendations."
    elif message.lower().strip() in ["hi", "hello", "hey"]:
        bot_response = "Hello! How can I help you with food recommendations today?"
    else:
        bot_response = "I'm here to help with food recommendations. Try saying 'recommend food' or specify limits like 'Protein 20'."

    return jsonify({"reply": bot_response})

if __name__ == "__main__":
    app.run(host='0.0.0.0', port=5001, debug=False, threaded=False)
