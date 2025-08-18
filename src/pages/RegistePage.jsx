import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Form,
  FormItem,
  FormMessage,
  FormLabel,
  FormField,
  FormControl,
  FormDescription,
} from "@/components/ui/form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { axiosInstance } from "@/lib/axios";
import { GuestPage } from "@/components/guard/GuestPage";
const registerFormSchema = z
  .object({
    username: z
      .string()
      .min(3, "Username has to be between 3 and 16 characters")
      .max(16, "Username has to be between 3 and 16 characters"),
    password: z
      .string()
      .min(8, "your password needs to be 8 characters or more"),
    repeatPassword: z
      .string()
      .min(8, "your password needs to be 8 characters or more"),
  })
  .superRefine(({ password, repeatPassword }, ctx) => {
    if (password != repeatPassword) {
      ctx.addIssue({
        code: "custom",
        message: "Password didnot match",
        path: ["repeatPasword"],
      });
    }
  });

const RegisterPage = () => {
  const form = useForm({
    defaultValues: {
      username: "",
      password: "",
      repeatPassword: "",
    },
    resolver: zodResolver(registerFormSchema),
    //reValidateMode: "onChange",
    reValidateMode: "onSubmit",
  });
  const handleRegister = async (values) => {
    try {
      // cek apakah user sudah ada di db
      const userResponse = await axiosInstance.get("/users", {
        params: {
          username: values.username,
        },
      });
      if (userResponse.data.length) {
        alert("Username already taken");
        return;
      }
      await axiosInstance.post("/users", {
        username: values.username,
        password: values.password,
        role: "user",
      });
      alert("User Registered");
      form.reset();
    } catch (err) {
      console.log(err);
    }
    console.log(values);
    alert(
      `Username: ${values.username} | Password: ${values.password} | Repeat Password: ${values.repeatPassword}`
    );
  };
  return (
    <GuestPage>
      <main className="px-4 mx-auto py-8 flex flex-col justify-center items-center max-w-screen-md h-[80vh]">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleRegister)}
            className="w-full max-w-[540px]"
          >
            <Card>
              <CardHeader>
                <CardTitle>Create An Account</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Username</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormDescription>
                        Username has to between 3 - 16 characters or more
                      </FormDescription>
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
                        <Input {...field} type="password" />
                      </FormControl>
                      <FormDescription>
                        Password has to be 8 characters or more
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="repeatPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirm Password</FormLabel>
                      <FormControl>
                        <Input {...field} type="password" />
                      </FormControl>
                      <FormDescription>
                        Make Sure you password match
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter>
                <div className="flex flex-col space-y-4 w-full">
                  <Button type="submit" /*disabled={!form.formState.isValid}*/>
                    Register
                  </Button>
                  <Button variant="link" className="w-full">
                    Log in insteaad
                  </Button>
                </div>
              </CardFooter>
            </Card>
          </form>
        </Form>
      </main>
    </GuestPage>
  );
};

export default RegisterPage;
