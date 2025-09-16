import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import SignUpForm from "@/components/auth/SignUpForm";
export default function SignupPage() {
  return (
    <section className="flex justify-center items-center">
      <Card className="border border-card-border shadow-sm w-lg">
        <CardHeader>
          <CardTitle>
            <h1 className="text-2xl">Create an account</h1>
          </CardTitle>
          <CardDescription>Enter your email below to create your account</CardDescription>
        </CardHeader>
        <CardContent>
          <SignUpForm />
        </CardContent>
      </Card>
    </section>
  );
}
