"use client";
import { authClient } from "@/lib/auth-client";
import { Check, Eye, EyeSlash } from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  InputGroup,
  Label,
  TextField,
} from "@heroui/react";
import Link from "next/link";
import React, { useState } from "react";
import { toast } from "react-toastify";

const SignInPage = () => {

  const [isVisible, setIsVisible] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const userData = Object.fromEntries(formData.entries());
    // console.log("submit data:", userData)

    const { data, error } = await authClient.signIn.email({
      email: userData.email,
      password: userData.password,
      callbackURL: "/",
    });

    if(error){
        toast.error(error.message || "Login Failed");
        return;
    }
    toast.success("Login successful");

    console.log("signin", { data, error });
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center">
      <h1 className="text-3xl">Login</h1>

      <Form
        className="flex w-96 flex-col gap-4 border p-10 bg-[#edecec] m-5 rounded-xl shadow-xl "
        onSubmit={onSubmit}
      >
        <TextField
          isRequired
          name="email"
          type="email"
          validate={(value) => {
            if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
              return "Please enter a valid email address";
            }
            return null;
          }}
        >
          <Label>Email</Label>
          <Input placeholder="john@example.com" />
          <FieldError />
        </TextField>

        <TextField className="w-full max-w-[280px]" >
          <Label>Password</Label>
          <InputGroup>
            <InputGroup.Input
            name="password"
              className="w-full max-w-[280px]"
              type={isVisible ? "text" : "password"}
            />
            <InputGroup.Suffix className="pr-0">
              <Button
                isIconOnly
                aria-label={isVisible ? "Hide password" : "Show password"}
                size="sm"
                variant="ghost"
                onPress={() => setIsVisible(!isVisible)}
              >
                {isVisible ? (
                  <Eye className="size-4" />
                ) : (
                  <EyeSlash className="size-4" />
                )}
              </Button>
            </InputGroup.Suffix>
          </InputGroup>
        </TextField>

        <div className="flex flex-col mt-5 gap-4 justify-center items-center">
          <Button type="submit">
            <Check />
            Login
          </Button>
          <Link href="/auth/signup">Sign UP</Link>
        </div>
      </Form>
    </div>
  );
};

export default SignInPage;
