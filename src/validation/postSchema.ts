import { z } from "zod";

const titleSchema = z
  .string()
  .min(3, "Title must be at least 3 characters long")
  .max(25, "Title must not exceed 25 characters");

const bodySchema = z
  .string()
  .min(3, "Body must be at least 3 characters long")
  .max(255, "Body must not exceed 255 characters");


// const imageSchema = z
//   .instanceof(File)
//   .refine((file) => file.size <= 1024 * 1024 * 2, "Max image size is 2MB")
//   .refine(
//     (file) => ["image/jpeg", "image/png", "image/gif"].includes(file.type),
//     "Only JPEG/PNG/GIF allowed"
//   )
//   .nullable()
//   .optional();

// const videoSchema = z
//   .instanceof(File)
//   .refine((file) => file.size <= 1024 * 1024 * 50, "Max video size is 50MB")
//   .refine(
//     (file) => ["video/mp4", "video/webm"].includes(file.type),
//     "Only MP4/WebM/Ogg allowed"
//   )
//   .nullable()
//   .optional();

const visibilitySchema = z.enum(["public", "private", "friends", "me"]);

const fileSchema = z
  .instanceof(File)
  .refine(
    (file) =>
      ["image/jpeg", "image/png", "image/gif", "video/mp4", "video/webm"].includes(file.type),
    "Only JPEG/PNG/GIF images or MP4/WebM videos allowed"
  )
  .nullable()
  .optional();

export const postSchema = z.object({
  title: titleSchema,
  body: bodySchema,
  file: fileSchema,
  visibility: visibilitySchema,
});
