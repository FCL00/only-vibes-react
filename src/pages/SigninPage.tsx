import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import LoginForm from "@/components/auth/LoginForm";

export default function SigninPage() {
 
  return (
    <>
      <section className="flex justify-center items-center">
        <Card className="border border-card-border shadow-sm w-lg">
          <CardHeader>
            <CardTitle>
              <h1 className="text-2xl">Login</h1>
            </CardTitle>
            <CardDescription>Enter your email below to login to your account</CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm/>
          </CardContent>
        </Card>
      </section>
    </>
  );
}
