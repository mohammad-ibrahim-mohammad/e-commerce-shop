"use client";
import React from "react";
import { useAppDispatch, useAppSelector } from "../_store/hooks";
import { addItem } from "../_store/slices/cartSlice";
import { Product } from "../_helpers/types";

interface CartButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  product: Product;
}
function Cartbutton({ children, product, ...props }: CartButtonProps) {
  const cart = useAppSelector((state) => state.cart.cart);
  const dispatch = useAppDispatch();

  function handleAddItem() {
    dispatch(addItem(product));
  }

  return (
    <button onClick={handleAddItem} type="button" {...props}>
      {children}
    </button>
  );
}

export default Cartbutton;
