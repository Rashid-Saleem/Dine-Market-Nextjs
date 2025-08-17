import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Define the shape of a single cart item
export interface CartItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
  description: string;
  imageUrl: string;
}

// Define the shape of the cart state
export interface CartState {
  items: CartItem[];
  totalQuantity: number;
  totalPrice: number;
}

// Set the initial state
const initialState: CartState = {
  items: [],
  totalQuantity: 0,
  totalPrice: 0,
};

// Create the cart slice with reducers
const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Add a new item to the cart or update an existing one
    addToCart: (state, action: PayloadAction<Omit<CartItem, 'quantity'>>) => {
      const newItem = action.payload;
      const existingItem = state.items.find(item => item.id === newItem.id);

      if (existingItem) {
        // If item exists, update its quantity and price
        existingItem.quantity += 1;
        existingItem.price += newItem.price;
      } else {
        // If not, add the new item to the cart
        state.items.push({
          ...newItem,
          quantity: 1,
        });
      }
      state.totalQuantity += 1;
      state.totalPrice += newItem.price;
    },

    // Remove an item entirely from the cart
    removeFromCart: (state, action: PayloadAction<string>) => {
      const idToRemove = action.payload;
      const itemToRemove = state.items.find(item => item.id === idToRemove);

      if (itemToRemove) {
        state.totalQuantity -= itemToRemove.quantity;
        state.totalPrice -= itemToRemove.price;
        state.items = state.items.filter(item => item.id !== idToRemove);
      }
    },

    // Increase the quantity of an existing item
    increaseQuantity: (state, action: PayloadAction<string>) => {
      const idToIncrease = action.payload;
      const existingItem = state.items.find(item => item.id === idToIncrease);

      if (existingItem) {
        const unitPrice = existingItem.price / existingItem.quantity;
        existingItem.quantity += 1;
        existingItem.price += unitPrice;
        state.totalQuantity += 1;
        state.totalPrice += unitPrice;
      }
    },

    // Decrease the quantity of an existing item
    decreaseQuantity: (state, action: PayloadAction<string>) => {
      const idToDecrease = action.payload;
      const existingItem = state.items.find(item => item.id === idToDecrease);

      if (existingItem) {
        if (existingItem.quantity > 1) {
          const unitPrice = existingItem.price / existingItem.quantity;
          existingItem.quantity -= 1;
          existingItem.price -= unitPrice;
          state.totalQuantity -= 1;
          state.totalPrice -= unitPrice;
        } else {
          // If quantity becomes 1, remove the item entirely
          state.totalQuantity -= existingItem.quantity;
          state.totalPrice -= existingItem.price;
          state.items = state.items.filter(item => item.id !== idToDecrease);
        }
      }
    },
  },
});

// Export the actions
export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity } = cartSlice.actions;

// Export the reducer
export default cartSlice.reducer;


// import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// // Define the shape of a single cart item
// export interface CartItem {
//   id: string;
//   title: string;
//   price: number;
//   quantity: number;
//   description: string;
//   imageUrl: string;
// }

// // Define the shape of the cart state
// export interface CartState {
//   items: CartItem[];
//   totalQuantity: number;
//   totalPrice: number;
// }

// // Set the initial state
// const initialState: CartState = {
//   items: [],
//   totalQuantity: 0,
//   totalPrice: 0,
// };

// // Create the cart slice with reducers
// const cartSlice = createSlice({
//   name: 'cart',
//   initialState,
//   reducers: {
//     // Add a new item to the cart or update an existing one
//     addToCart: (state, action: PayloadAction<Omit<CartItem, 'quantity'>>) => {
//       const newItem = action.payload;
//       const existingItem = state.items.find(item => item.id === newItem.id);

//       if (existingItem) {
//         // If item exists, update its quantity and price
//         existingItem.quantity += 1;
//         existingItem.price = newItem.price * existingItem.quantity;
//       } else {
//         // If not, add the new item to the cart
//         state.items.push({
//           ...newItem,
//           quantity: 1,
//         });
//       }
//       state.totalQuantity += 1;
//       state.totalPrice += newItem.price;
//     },

//     // Remove an item entirely from the cart
//     removeFromCart: (state, action: PayloadAction<string>) => {
//       const idToRemove = action.payload;
//       const itemToRemove = state.items.find(item => item.id === idToRemove);

//       if (itemToRemove) {
//         state.totalQuantity -= itemToRemove.quantity;
//         state.totalPrice -= itemToRemove.price;
//         state.items = state.items.filter(item => item.id !== idToRemove);
//       }
//     },

//     // Increase the quantity of an existing item
//     increaseQuantity: (state, action: PayloadAction<string>) => {
//       const idToIncrease = action.payload;
//       const existingItem = state.items.find(item => item.id === idToIncrease);

//       if (existingItem) {
//         existingItem.quantity += 1;
//         // Recalculate price based on the original price if you have it,
//         // otherwise, you need to pass it in the action or update logic
//         // For simplicity, let's assume item.price is the unit price here
//         state.totalQuantity += 1;
//         state.totalPrice += existingItem.price / (existingItem.quantity - 1); // Subtract the unit price
//       }
//     },

//     // Decrease the quantity of an existing item
//     decreaseQuantity: (state, action: PayloadAction<string>) => {
//       const idToDecrease = action.payload;
//       const existingItem = state.items.find(item => item.id === idToDecrease);

//       if (existingItem) {
//         if (existingItem.quantity > 1) {
//           existingItem.quantity -= 1;
//           state.totalQuantity -= 1;
//           state.totalPrice -= existingItem.price / (existingItem.quantity + 1); // Subtract the unit price
//         } else {
//           // If quantity becomes 1 and you decrease, remove the item
//           state.totalQuantity -= 1;
//           state.totalPrice -= existingItem.price;
//           state.items = state.items.filter(item => item.id !== idToDecrease);
//         }
//       }
//     },
//   },
// });

// // Export the actions
// export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity } = cartSlice.actions;

// // Export the reducer
// export default cartSlice.reducer;


