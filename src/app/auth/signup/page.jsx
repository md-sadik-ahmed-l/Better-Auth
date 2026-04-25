"use client";

import { authClient } from "@/lib/auth-client";
import { Check } from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";

// import { object } from "better-auth/*";

const SignUpPage = () => {

  const onSubmit = async(e) => {
    e.preventDefault();
    const formData =new FormData (e.currentTarget);
    const userData = Object.fromEntries (formData.entries())
    // console.log("submit data:", userData)
    

    const {data, error} = await authClient.signUp.email({
        name: userData.name,
        email: userData.email,
        password: userData.password,
        callbackURL:'/'
    })

    console.log("signup", {data, error})

  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center">
      <h1 className="text-3xl">Sign Up</h1>

      <Form
        className="flex w-96 flex-col gap-4 border p-10 bg-[#edecec] m-5 rounded-xl shadow-xl "
        onSubmit={onSubmit}
      >
        <TextField isRequired className="w-full max-w-64" name="name">
          <Label>Full Name</Label>
          <Input  placeholder="Enter your name" />
          <Description>This field is required</Description>
        </TextField> 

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
          <Input  placeholder="john@example.com" />
          <FieldError />
        </TextField>
        <TextField
          isRequired
          minLength={8}
          name="password"
          type="password"
          validate={(value) => {
            if (value.length < 8) {
              return "Password must be at least 8 characters";
            }
            if (!/[A-Z]/.test(value)) {
              return "Password must contain at least one uppercase letter";
            }
            if (!/[0-9]/.test(value)) {
              return "Password must contain at least one number";
            }
            return null;
          }}
        >
          <Label>Password</Label>
          <Input placeholder="Enter your password" />
          <Description>
            Must be at least 8 characters with 1 uppercase and 1 number
          </Description>
          <FieldError />
        </TextField>
        <div className="flex gap-2">
          <Button type="submit">
            <Check />
            Submit
          </Button>
          <Button type="reset" variant="secondary">
            Reset
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default SignUpPage;
