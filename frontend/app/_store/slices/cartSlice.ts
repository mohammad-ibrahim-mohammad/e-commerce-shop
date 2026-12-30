import { Product } from "@/app/_helpers/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface CartItem extends Product {
  quantity: number;
}

export interface CartStateType {
  cart: CartItem[];
}

const initialState: CartStateType = {
  cart: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<Product>) {
      const newProduct = action.payload;
      const existingItem = state.cart.find((item) => item.id === newProduct.id);

      if (!existingItem) {
        state.cart.push({ ...newProduct, quantity: 1 });
        return;
      }

      existingItem.quantity += 1;
    },

    removeItem(state, action: PayloadAction<Product["id"]>) {
      const productId = action.payload;
      const existingItem = state.cart.find((item) => item.id === productId);

      if (!existingItem) return;

      if (existingItem.quantity === 1) {
        state.cart = state.cart.filter((item) => item.id !== productId);
        return;
      }

      existingItem.quantity -= 1;
    },

    clear(state) {
      state.cart = [];
    },
  },
});

export const { addItem, removeItem, clear } = cartSlice.actions;

export default cartSlice.reducer;
