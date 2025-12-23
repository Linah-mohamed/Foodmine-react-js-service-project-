# import pandas as pd
# import torch
# from transformers import AutoTokenizer, AutoModel
# import pickle
# import os
# from sklearn.neighbors import NearestNeighbors

# csv_file_path = os.path.join(os.path.dirname(__file__), 'healthy_chat_dataset_with_greetings_only_edit200.csv')
# df = pd.read_csv(csv_file_path)

# if 'prompt' not in df.columns or 'response' not in df.columns:
#     raise ValueError("The CSV must have 'prompt' and 'response' columns.")

# prompts = df['prompt'].astype(str).tolist()
# responses = df['response'].astype(str).tolist()

# # Load DistilBERT
# tokenizer = AutoTokenizer.from_pretrained("distilbert-base-uncased")
# model = AutoModel.from_pretrained("distilbert-base-uncased")
# model.eval()

# def encode(text):
#     inputs = tokenizer(text, return_tensors="pt", truncation=True, padding=True)
#     with torch.no_grad():
#         outputs = model(**inputs)
#     return outputs.last_hidden_state[:, 0, :].squeeze().numpy()

# # Encode prompts
# embeddings = [encode(text) for text in prompts]

# # Train NearestNeighbors on embeddings
# nn_model = NearestNeighbors(n_neighbors=1, metric='cosine')
# nn_model.fit(embeddings)


# model_file_path = os.path.join(os.path.dirname(__file__), 'chatbot_model.pkl')
# with open(model_file_path, "wb") as f:
#     pickle.dump((nn_model, embeddings, prompts, responses, tokenizer, model), f)

# print("✅ DistilBERT model trained and saved.")
