import { createSlice } from "@reduxjs/toolkit";

interface State {
  clientSecret: string;
}

const initialState: State = {
  clientSecret: "",
};

const paymentSlice = createSlice({
  name: "payment",
  initialState,
  reducers: {
    addClientSecret(state, action) {
      state.clientSecret = action.payload;
    },
  },
});

export const { addClientSecret } = paymentSlice.actions;

export default paymentSlice.reducer;
