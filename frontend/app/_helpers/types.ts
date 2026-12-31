export type FormState = {
  ok?: boolean;
  message?: string;
  errors?: Record<string, string>;
  values?: Record<string, string>;
};

export interface User {
  name: string;
  email: string;
  phone: string;
  password: string;
  passwordConfirm: string;
  avatar?: File;
  "created-at"?: string;
  "updated-at"?: string;
}

export interface Product {
  id: number;
  name: string;
  images: string[];
  regular_price: number;
  discount_price: number | null;
  sku: string;
  description: string;
  product_status_id: number;
  quantity: number;
  taxable: boolean;
  created_at: Date;
  updated_at: Date;
  color: string;
  brand_id: number | null;
  brand_name: string | null;
}

export type ShippingInfo = {
  name: string;
  email: string;
  phone: string;
  address: string;
};

export type CheckoutFormState = {
  ok?: boolean;
  message?: string;
  errors?: Partial<Record<keyof ShippingInfo, string>>;
  values?: ShippingInfo;
};

export type Order = {
  name: string;
  email: string;
  phone: string;
  address: string;
  products: {
    id: number;
    quantity: number;
  }[];
};

export type UserOrder = {
  id: number;
  user_id: number;
  shipping_name: string;
  shipping_email: string;
  shipping_phone: string;
  shipping_address: string;
  total_price: number;
  created_at: Date;
  updated_at: Date;
  status: string;
  items_count: number;
};
export type OrderDetailsType = {
  id: number;
  user_id: number;
  shipping_name: string;
  shipping_email: string;
  shipping_phone: string;
  shipping_address: string;
  total_price: number;
  created_at: Date;
  updated_at: Date;
  status: string;
  order_items: OrderItemType[];
};
export type OrderItemType = {
  id: number;
  name: string;
  sku: string;
  description: string;
  images: string[];
  quantity: number;
  unit_price: number;
};

export type CategoryType = { id: number; name: string };
