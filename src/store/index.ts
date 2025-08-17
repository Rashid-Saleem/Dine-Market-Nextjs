
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './slices/cartSlice';

// Configure the store by passing the root reducer
export const store = configureStore({
  reducer: {
    // The key 'cart' will be the name of the state in your application
    cart: cartReducer,
  },
});

// Define types for the root state and dispatch function
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
