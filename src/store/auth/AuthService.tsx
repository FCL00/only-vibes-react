import type { Credentials, Response, User } from "@/types";
const BASE_URL = import.meta.env.VITE_BASE_URL;

export const loginUser = async (credentials: Credentials): Promise<Response<User>> => {
  try {
    const res = await fetch(`${BASE_URL}/auth/sign-in`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
      credentials: "include",
    });

    if (!res.ok) {
      const errorData: { message: string } = await res.json();
      throw new Error(errorData.message || "Login failed");
    }
    const data: Response<User> = await res.json();
    return data;
  } catch (error) {
    console.error(error as Error);
    throw error;
  }
};

export const registerUser = async (credentials: Credentials): Promise<Response<User>> => {
  console.log("Base URL:", BASE_URL);
  try {
    const res = await fetch(`${BASE_URL}/auth/sign-up`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
      credentials: "include",
    });

    if (!res.ok) {
      const errorData: { message: string } = await res.json();
      throw new Error(errorData.message || "Login failed");
    }

    const data: Response<User> = await res.json();
    return data;
  } catch (error) {
    console.error(error as Error);
    throw error;
  }
};

export const logoutUser = async (): Promise<Response<null>> => {
  try {
    const res = await fetch(`${BASE_URL}/auth/sign-out`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!res.ok) {
      const errorData: { message: string } = await res.json();
      throw new Error(errorData.message || "Logout Failed");
    }

    const data: Response<null> = await res.json();
    return data;
  } catch (error) {
    console.error(error as Error);
    throw error;
  }
};

export const refreshToken = async (): Promise<Response<User>> => {
  try {
    const res = await fetch(`${BASE_URL}/auth/refresh-token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!res.ok) {
      const errorData: { message: string } = await res.json();
      throw new Error(errorData.message || "Login Failed");
    }

    const data: Response<User> = await res.json();
    return data;

  } catch (error) {
    console.error(error as Error);
    throw error;
  }
};
