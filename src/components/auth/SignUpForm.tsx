import { authSchema } from "@/validation/authSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Link, useNavigate} from "react-router";
import { z } from "zod";
import type { AppDispatch } from "@/store";
import { useDispatch, useSelector } from "react-redux";
import { selectAuth, signUp } from "@/store/auth/AuthSlice";
import {toast} from "sonner";


export default function SignUpForm() {
  const navigate = useNavigate()
  const dispatch = useDispatch<AppDispatch>();
  const {status} = useSelector(selectAuth)

  const form = useForm<z.infer<typeof authSchema.signUp>>({
    resolver: zodResolver(authSchema.signUp),
    defaultValues: {
      username: "",
      email: "",
      password: "",
      password_confirmation: "",
    },
  });

  function onSubmit(values: z.infer<typeof authSchema.signUp>) {
    console.log(values);

    dispatch(signUp(values)).unwrap().then((res) => {
      toast.success(res.message)
      navigate('/sign-up')
    }).catch((error) => {
      navigate
      console.error(error)
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="Enter your username" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="Enter your email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem className="mb-4">
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="Enter your password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password_confirmation"
          render={({ field }) => (
            <FormItem className="mb-4">
              <FormLabel>Retype Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="Confirm your password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button className="w-full" type="submit">
          { status === 'pending'? "Loading..." : "Create an account"}
        </Button>
        <div className="flex justify-center">
          <small>
            Already have an account?
            <Link to="/sign-in" className="text-center ml-1">
              <span className="underline">Login here</span>
            </Link>
          </small>
        </div>
      </form>
    </Form>
  );
}
