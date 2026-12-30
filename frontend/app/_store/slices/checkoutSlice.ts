import { ShippingInfo } from "@/app/_helpers/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type State = {
  shippingInfo: Partial<ShippingInfo>;
};
const initialState: State = {
  shippingInfo: {},
};
const checkoutSlice = createSlice({
  name: "checkout",
  initialState,
  reducers: {
    addInfo(state, action: PayloadAction<ShippingInfo>) {
      state.shippingInfo = action.payload;
    },
    editInfo(state, action: PayloadAction<Partial<ShippingInfo>>) {
      Object.assign(state.shippingInfo, action.payload);
    },
    clearInfo(state) {
      state.shippingInfo = {};
    },
  },
});

export const { addInfo, editInfo, clearInfo } = checkoutSlice.actions;

export default checkoutSlice.reducer;
