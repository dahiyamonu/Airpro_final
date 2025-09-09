"use client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import * as z from "zod";

// ✅ Zod validation
const formSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export default function SignInViewPage(){
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const submitForm = (data: z.infer<typeof formSchema>) => {
    console.log("Login successful", data);
    router.push("/dashboard");
  };

  return (
  <div className="relative h-screen flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0">
    {/* Left side panel */}
    <div className="bg-muted relative hidden h-full flex-col p-10 text-white lg:flex dark:border-r">
      <Image
        src="/login.avif"
        alt="Background"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute bottom-10 left-10 z-20 text-white">
        <h1 className="text-2xl font-bold">Logo</h1>
        <blockquote className="mt-4 max-w-md text-lg">
          &ldquo;This starter template has saved me countless hours of work
          and helped me deliver projects to my clients faster than ever before.&rdquo;
          <footer className="text-sm mt-2">Random Dude</footer>
        </blockquote>
      </div>
    </div>

    {/* Right side form */}
    <div className="flex h-full items-center justify-center p-4 lg:p-8">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="flex justify-center mb-4">
          <Image
            src="/logo.png"
            alt="Logo"
            width={100}
            height={100}
          />
        </div>

        {/* Card */}
        <Card className="w-full shadow-md rounded-2xl">
          <CardHeader>
            <CardTitle className="text-center font-bold text-xl md:text-2xl">
              SIGN IN
            </CardTitle>
            <CardDescription className="text-center font-semibold">
              Sign in to your Airpro account
            </CardDescription>
          </CardHeader>

          <CardContent>
            <Form {...form}>
              <form
                className="flex flex-col gap-4"
                onSubmit={form.handleSubmit(submitForm)}
              >
                {/* Email */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email/Username</FormLabel>
                      <FormControl>
                        <Input placeholder="ali@transpify.com" {...field} />
                      </FormControl>
                      <FormDescription>
                        This is the email address you signed up with.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Password */}
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <PasswordInput placeholder="Password" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Submit Button */}
                <Button type="submit" className="w-full md:w-auto">
                  Sign In
                </Button>
              </form>
            </Form>
          </CardContent>

          {/* Footer */}
          <CardFooter className="flex flex-col sm:flex-row gap-2 sm:justify-between sm:items-center">
            <small>Don&apos;t have an account?</small>
            <Button asChild variant="outline" size="sm" className="w-full sm:w-auto">
              <Link href="/auth/sign-up">Sign-up</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  </div>
  );
}
