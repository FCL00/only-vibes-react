import { authSchema } from "@/validation/authSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Link } from "react-router";
import { z } from "zod";
import { useDispatch, useSelector } from "react-redux";
import { selectAuth, signIn } from "@/store/auth/AuthSlice";
import { useNavigate } from "react-router";
import type { AppDispatch } from "@/store"
import { toast } from "sonner";

export default function LoginForm() {
  const dispatch = useDispatch<AppDispatch>();
  const { status } = useSelector(selectAuth);
  const navigate = useNavigate();

  const form = useForm<z.infer<typeof authSchema.signIn>>({
    resolver: zodResolver(authSchema.signIn),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(values: z.infer<typeof authSchema.signIn>) {
    console.log(values);

    dispatch(signIn(values)).unwrap().then((res) => {
      toast.success(res.message)
      navigate('/')
    }).catch((error) => {
      console.error(error)
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="Enter your email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="Enter your password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end">
          <Link to="/forgot-password">
            <span className="text-sm">Forgot Password?</span>
          </Link>
        </div>
        <Button className="w-full" type="submit">
          { status === "pending" ? "Authenticating...": "Login"}
        </Button>
        <Button className="w-full" type="button" variant="outline">
          Login with Google
        </Button>
        <div className="flex justify-center">
          <small>
            Don't have an account yet?
            <Link to="/sign-up" className="text-center ml-1">
              <span className="underline">Sign Up</span>
            </Link>
          </small>
        </div>
      </form>
    </Form>
  );
}
