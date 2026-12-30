"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useAppSelector } from "../_store/hooks";

type Props = ComponentProps<typeof Link>;

function CartLink({ ...props }: Props) {
  const cart = useAppSelector((state) => state.cart.cart);
  const totalQuantity = cart.reduce((acc, item) => (acc += item.quantity), 0);

  return <Link {...props}>Cart ({totalQuantity})</Link>;
}

export default CartLink;
