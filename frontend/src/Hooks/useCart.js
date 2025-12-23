import React ,{createContext, useContext, useEffect, useState} from 'react'
import { useAuth } from './useAuth';
// import { sample_foods } from '../data';

const CartContext = createContext(null);
const EMPTY_CART={
  items:[],
  totalPrice:0,
  totalCount:0,
};

// Get cart key for a specific user
function getCartKey(userId) {
  return userId ? `cart-${userId}` : 'cart-guest';
}

// Get cart from localStorage
function getCartFromLocalStorage(cartKey) {
  try {
    const storedCart = localStorage.getItem(cartKey);
    return storedCart ? JSON.parse(storedCart) : EMPTY_CART;
  } catch (error) {
    console.error('Error reading cart from localStorage:', error);
    return EMPTY_CART;
  }
}

export default function CartProvider({children}) {
  const { user } = useAuth();
  const userId = user?.id || user?.email || null;
  
  // Initialize with empty cart, will load user-specific cart in useEffect
  const [cartItems , setcartItems]=useState([]);
  const [totalPrice, setTotalPrice]=useState(0);
  const [totalCount, setTotalCount]=useState(0);

  // Load user-specific cart when user changes
  useEffect(() => {
    const cartKey = getCartKey(userId);
    const userCart = getCartFromLocalStorage(cartKey);
    setcartItems(userCart.items || []);
    setTotalPrice(userCart.totalPrice || 0);
    setTotalCount(userCart.totalCount || 0);
    
    // Clean up old 'cart' key if it exists (migration from old implementation)
    if (localStorage.getItem('cart')) {
      localStorage.removeItem('cart');
    }
  }, [userId]);

  useEffect(()=> {
    const totalPrice= sum(cartItems.map(item=> item.price));
    const totalCount= sum(cartItems.map(item=> item.quantity));
    setTotalPrice(totalPrice);
    setTotalCount(totalCount);

    // Save cart with user-specific key
    const currentCartKey = getCartKey(userId);
    localStorage.setItem(currentCartKey, JSON.stringify({
      items: cartItems,
      totalPrice,
      totalCount,
    }))

  }, [cartItems, userId]);

    const sum= items=>{
      return items.reduce((preValue, curValue)=> preValue + curValue , 0);
    }

    const removeFromCart= foodId => {
      const filteredCartItems = cartItems.filter(item => item.food.id !== foodId);
      setcartItems(filteredCartItems);
    };

const changeQuantity = (cartItem, newQuantity) => {
  const {food} = cartItem;

  const changedCartItem = {
    ...cartItem,
    quantity: newQuantity,
    price: food.price * newQuantity,
  };

  setcartItems(
    cartItems.map(item => (item.food.id === food.id? changedCartItem : item))
  );
};

const clearCart = () => {
  const cartKey = getCartKey(userId);
  setcartItems([]);
  setTotalPrice(0);
  setTotalCount(0);
  localStorage.removeItem(cartKey);
};

const addToCart = food =>{
  const cartItem= cartItems.find(item=> item.food.id=== food.id);

  if(cartItem){
    changeQuantity(cartItem, cartItem.quantity + 1);
  }
  else
  {
    setcartItems([...cartItems, {food, quantity: 1, price: food.price}])
  }
}
  return (
    <CartContext.Provider value={{cart:{items: cartItems, totalPrice, totalCount},
    removeFromCart,
    changeQuantity, 
    addToCart,
    clearCart,
    }}>
    {children}
    </CartContext.Provider>
  )
}

export const useCart=() => useContext(CartContext);
