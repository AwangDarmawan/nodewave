
"use client";

import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Paragraph } from "@/components/ui/paragraph";

// import Image from "next/image";


export default function Home() {
 const [showPassword, setShowPassword] = useState(false);

  return (
    <>
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md ">
          <h1 className="text-[56px] font-bold leading-[100%] tracking-[0.23px] text-center p-4 rounded-lg text-[#44444F]">
          Sign In 
        </h1>
        <Paragraph className="text-center text-[#92929D]">Just sign in if you have an account in here. Enjoy our Website</Paragraph>
        
      <Card className="w-full max-w-md  border  shadow-md  bg-white">
        

        <CardContent className="space-y-4">
          <form className="flex flex-col gap-7 ">
            {/* Username */}
            <div className="flex flex-col space-y-1 relative">
              <Label htmlFor="username" className=" text-[#0062FF] font-normal absolute top-0 bottom-9 left-2 bg-white"> Your Email / Username</Label>
              <Input
                id="username"
                type="text"
                name="username"
                placeholder="soeraji@squareteam.com"
                required
                className=" text-black focus-visible:ring-blue-500"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col space-y-1 relative">
              <Label htmlFor="password" className="  text-[#0062FF] font-normal absolute top-0 bottom-10 left-2  ">Password</Label>
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                required
                className="bg-transparent text-black  focus-visible:ring-blue-500  pr-10  " 
              />
              
      
              <button
                type="button"
                className="absolute right-3 top-2 text-gray-400 "
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* Submit Button */}
            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
              Login
            </Button>
          </form>
        </CardContent>

       
      </Card>
      <Paragraph className="text-center font-bold text-[#0062FF]"> Already have an Square account? 
      <Link href="/register">
      Log in</Link></Paragraph>
    </div>
    </div>
    </>
  );
}




// src/app/page.tsx
// "use client";

// import { useRouter } from "next/navigation";
// import { useEffect } from "react";

// export default function HomePage() {
//   const router = useRouter();

//   useEffect(() => {
//     const token = localStorage.getItem("access_token");

//     if (token) {
//       // Jika user sudah login, arahkan ke halaman todo
//       router.push("/todos");
//     } else {
//       // Jika belum login, arahkan ke halaman login
//       router.push("/login");
//     }
//   }, [router]);

//   return null; // tidak menampilkan apa pun (karena hanya redirect)
// }
