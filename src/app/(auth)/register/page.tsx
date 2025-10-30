"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Paragraph } from "@/components/ui/paragraph";
import { PhoneInput } from "@/components/ui/phone-number";
import { registerUser } from "@/app/services/authApi";
import { RegisterForm, RegisterSchema } from "@/app/schema/registerSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { FormErrorMessage, inputClass } from "@/lib/formHelper";



export default function RegisterForm() {
    const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RegisterForm>({
    resolver: zodResolver(RegisterSchema),
  });

  const mutation = useMutation({
    mutationFn: registerUser,
    onSuccess: (data) => {
      // Simpan token ke localStorage
      localStorage.setItem("access_token", data.content.token);
      localStorage.setItem("user", JSON.stringify(data.content.user));

      toast.success(data.message || "Registrasi berhasil!");
      reset();
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Gagal melakukan registrasi");
    },
  });

  const onSubmit = (data: RegisterForm) => mutation.mutate(data);

  const [countryCode, setCountryCode] = useState("+62");

 

  return (
   <>
      <div className="flex min-h-screen items-center justify-center px-4">
          <div className="w-full max-w-md ">
              <h1 className="text-[56px] font-bold leading-[100%] tracking-[0.23px] text-center p-4 rounded-lg text-[#44444F]">
              Register
            </h1>
            <Paragraph className="text-center text-[#92929D]">Let’s Sign up first for enter into Square Website. Uh She Up!</Paragraph>
       <Card className="w-full max-w-md shadow-xl border border-gray-100">
        

        <CardContent>
          <form  className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"   
                  placeholder="Soeraji"       
                  type="text"
                  className={inputClass(errors.fullName)}
                  {...register("fullName")}
                  required
                />
                 <FormErrorMessage error={errors.fullName} />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  
                {...register("email")}
                 required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <div className="flex items-center gap-2">
                
                     <PhoneInput
                     countryCode={countryCode}
                     onCountryCodeChange={setCountryCode}
                     name="phone"
                  
                     required
                                />
                  
                </div>
              </div>
              <div>
                <Label htmlFor="country">Your Country</Label>
                <Input
                  id="country"
                  name="country"
                  placeholder="Indonesia"
              
                />
              </div>
            </div>

            <div>
              <Label htmlFor="email">Mail Address</Label>
              <div className="flex items-center relative ">
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="username"
               
                  required
                />
                <span className="ml-2 text-sm text-gray-500 absolute right-3 top-2 ">@squareteam.com</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
              
                  required
                />
              </div>
              <div>
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="••••••••"

                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="about">Tell us about yourself</Label>
              <Textarea
                id="about"
                name="about"
                placeholder="Hello my name..."
            
              />
            </div>

            <div className="flex justify-between pt-4 gap-3">
              <Button
                type="button"
                variant="outline"
                className="w-[30%]"
              >
                Login
              </Button>
              <Button
                type="submit"
                className="w-[70%] bg-blue-600 hover:bg-blue-700"
              >
                Register
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
    </div>
    </>
  );
}
