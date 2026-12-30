import { configureStore } from "@reduxjs/toolkit";
import cartSlice from "@/app/_store/slices/cartSlice";
import checkoutSlice from "@/app/_store/slices/checkoutSlice";
import paymentSlice from "@/app/_store/slices/paymentSlice";

const store = configureStore({
  reducer: {
    cart: cartSlice,
    checkout: checkoutSlice,
    payment: paymentSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
