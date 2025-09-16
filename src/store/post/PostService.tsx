import type { Response, Post } from "@/types";
const BASE_URL = import.meta.env.VITE_BASE_URL;

export const create = async (post: Post): Promise<Response<Post>> => {
  try {
    const formData = new FormData();
    formData.append("title", post.title);
    formData.append("body", post.body);
    formData.append("visibility", post.visibility);
    if (post.file) {
      formData.append("file", post.file); // File or null
    }

    const res = await fetch(`${BASE_URL}/posts/create-post`, {
      method: "POST",
      body: formData,
      credentials: "include",
    });

    if (!res.ok) {
      const errorData: { message: string } = await res.json();
      throw new Error(errorData.message || "Failed to upload the post");
    }

    const data: Response<Post> = await res.json();
    return data;
  } catch (error) {
    console.error(error as Error);
    throw error;
  }
};
