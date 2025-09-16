import { postSchema } from "@/validation/postSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { z } from "zod";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "@/store";
import { toast } from "sonner";
import { useNavigate } from "react-router";
import { selectPost, createPost } from "@/store/post/PostSlice";
import { MediaDropzone } from "../ui/media-dropzone";

interface PostFormProps {
  onSuccess: () => void;
}

export default function PostForm({ onSuccess }: PostFormProps) {
  const dispatch = useDispatch<AppDispatch>();
  const { status } = useSelector(selectPost);

  const navigate = useNavigate();
  const form = useForm<z.infer<typeof postSchema>>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: "",
      body: "",
      file: null,
      visibility: "public",
    },
  });

  function onSubmit(values: z.infer<typeof postSchema>) {
    dispatch(createPost(values))
      .unwrap()
      .then((res) => {
        toast.success(res.message);
        onSuccess();
      })
      .catch((err) => {
        toast.error(err);
      });
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
          <FormField
            control={form.control}
            name="visibility"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Visibility</FormLabel>
                <FormControl>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select visibility" />
                    </SelectTrigger>
                    <SelectContent className="border border-card-border">
                      <SelectItem value="public">Public</SelectItem>
                      <SelectItem value="private">Private</SelectItem>
                      <SelectItem value="friends">Friends</SelectItem>
                      <SelectItem value="me">Only Me</SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input placeholder="Enter a title" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="file"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Add Media</FormLabel>
                <FormControl>
                  <MediaDropzone field={field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="body"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Body</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Enter content here"
                    minLength={3}
                    maxLength={255}
                    className="h-32 resize-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => navigate("/")}>
              Cancel
            </Button>
            <Button type="submit">{status === "pending" ? "Uploading..." : "Create"}</Button>
          </div>
        </form>
      </Form>
    </>
  );
}
