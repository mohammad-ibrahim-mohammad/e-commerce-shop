"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { CheckoutFormState, FormState, Order, User } from "../_helpers/types";

export async function likeToggle({ productId }: { productId: number }) {
  const token = (await cookies()).get("jwt")?.value;

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/favorites`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: `jwt=${token}`,
    },
    body: JSON.stringify({ productId }),
  });

  if (!res.ok) throw new Error("Could not create your like!");

  const { data } = await res.json();

  revalidatePath("/products");

  return data.isLiked;
}

export async function createPaymentIntent(orderId: number) {
  const cookieStore = await cookies();
  const token = cookieStore.get("jwt")?.value;

  if (!token) throw new Error("You are not authorized");

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/payments/create-intent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: `jwt=${token}`,
      },
      body: JSON.stringify({ orderId }),
    },
  );

  if (!res.ok) throw new Error("Failed to create payment intent");

  const { data } = await res.json();

  return data.clientSecret;
}

export async function createOrder({ userOrder }: { userOrder: Order }) {
  const cookieStore = await cookies();
  const token = cookieStore.get("jwt")?.value;

  if (!token) throw new Error("you are not authorized to do this action");

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: `jwt=${token}`,
    },
    body: JSON.stringify(userOrder),
  });
  if (!res.ok) throw new Error("");

  const { data } = await res.json();

  return data.order;
}

export async function checkout(
  prevState: CheckoutFormState,
  formData: FormData,
): Promise<CheckoutFormState> {
  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    phone: String(formData.get("phone") ?? "").trim(),
    address: String(formData.get("address") ?? "").trim(),
  };

  const errors: FormState["errors"] = {};

  if (values.name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!values.email) {
    errors.email = "Email is required.";
  } else if (!emailRegex.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  const phoneRegex = /^\+?[0-9\s()-]{7,20}$/;

  if (!values.phone) {
    errors.phone = "Phone number is required.";
  } else if (!phoneRegex.test(values.phone)) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (values.address.length < 5) {
    errors.address = "Address must be at least 5 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return { errors, values };
  }

  return {
    ok: true,
    message: "success",
    values,
  };
}

export async function logout() {
  const cookieStore = await cookies();
  const token = cookieStore.get("jwt")?.value;

  await fetch(`${process.env.NEXT_PUBLIC_API_URL}/logout`, {
    method: "POST",
    headers: {
      Cookie: `jwt=${token}`,
    },
  });

  // Remove the cookie from the browser's Next.js session
  cookieStore.delete("jwt");

  redirect("/");
}
export async function updateProfile(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const avatar = formData.get("avatar");

  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    phone: String(formData.get("phone") ?? "").trim(),
  };

  const errors: Record<string, string> = {};

  if (avatar instanceof File && avatar.size > 0) {
    if (avatar.size > 5 * 1024 * 1024)
      errors.avatar = "Image must be less than 5MB";

    if (!avatar.type.startsWith("image/"))
      errors.avatar = "Please upload an image";
  }

  if (values.name.length < 2)
    errors.name = "Name must be at least 2 characters.";

  if (!/^\S+@\S+\.\S+$/.test(values.email))
    errors.email = "Enter a valid email.";

  if (!/^\+?\d{6,15}$/.test(values.phone))
    errors.phone = "Phone must be 6 to 15 digits.";

  if (Object.keys(errors).length) {
    return { errors, values };
  }

  const token = (await cookies()).get("jwt")?.value;

  const data = new FormData();

  data.append("name", values.name);
  data.append("email", values.email);
  data.append("phone", values.phone);

  if (avatar instanceof File && avatar.size > 0) {
    data.append("avatar", avatar);
  }

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/updateMe`, {
    method: "PATCH",
    headers: {
      Cookie: `jwt=${token}`,
    },
    body: data,
  });

  if (!res.ok) {
    return {
      ok: false,
      message: "Could not update your profile.",
      values,
    };
  }

  revalidatePath("/", "layout");

  return {
    ok: true,
    message: "Profile updated successfully.",
    values,
  };
}
export async function updatePassword(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = {
    currentPassword: String(formData.get("currentPassword") ?? ""),
    password: String(formData.get("password") ?? ""),
    passwordConfirm: String(formData.get("passwordConfirm") ?? ""),
  };

  const errors: Record<string, string> = {};

  if (values.currentPassword.length < 8)
    errors.currentPassword = "Password must be at least 8 characters.";

  if (values.password.length < 8)
    errors.password = "Password must be at least 8 characters.";

  if (values.passwordConfirm.length < 8)
    errors.passwordConfirm = "Password must be at least 8 characters.";

  if (values.password !== values.passwordConfirm)
    errors.passwordConfirm = "Passwords do not match.";

  if (Object.keys(errors).length) {
    return { errors };
  }

  const token = (await cookies()).get("jwt")?.value;

  if (!token) {
    return {
      ok: false,
      message: "You are not authenticated.",
    };
  }

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/users/updatePassword`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Cookie: `jwt=${token}`,
      },
      body: JSON.stringify(values),
    },
  );

  if (!res.ok) {
    return {
      ok: false,
      message: "Could not update your password. Check your current password.",
    };
  }

  revalidatePath("/", "layout");

  return {
    ok: true,
    message: "Password updated successfully.",
  };
}
export const signup = async (formdata: FormData) => {
  const name = String(formdata.get("name"));
  const email = String(formdata.get("email"));
  const phone = String(formdata.get("phone"));
  const password = String(formdata.get("password"));
  const passwordConfirm = String(formdata.get("passwordConfirm"));

  if (!name || !email || !phone || !password)
    throw new Error("Invalid input. please try again!");

  const user: User = {
    name,
    email,
    phone,
    password,
    passwordConfirm,
  };

  const res = await fetch("http://localhost:2000/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  if (!res.ok) throw new Error("Signup failed. Please try again!");

  const setCookie = res.headers.get("set-cookie");

  const jwt = setCookie?.match(/jwt=([^;]+)/)?.[1];

  if (!jwt) {
    throw new Error("JWT cookie not found");
  }

  const cookieStore = await cookies();

  cookieStore.set("jwt", jwt, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 90 * 24 * 60 * 60,
  });

  redirect("/");
};
export const login = async (formdata: FormData) => {
  const email = String(formdata.get("email"));
  const password = String(formdata.get("password"));

  if (!password || !email) throw new Error("Invalid input. please try again!");

  const user = {
    email,
    password,
  };

  const res = await fetch("http://localhost:2000/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  if (!res.ok) throw new Error("Login failed. Please check your credentials.");

  const setCookie = res.headers.get("set-cookie");

  const jwt = setCookie?.match(/jwt=([^;]+)/)?.[1];

  if (!jwt) {
    throw new Error("JWT cookie not found");
  }

  const cookieStore = await cookies();

  cookieStore.set("jwt", jwt, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 90 * 24 * 60 * 60,
  });

  redirect("/");
};
