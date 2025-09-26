"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { LogoText } from "@/components/ui/LogoText";
import { Input } from "@/components/ui/Input";


export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); // Reset error message
  
    const body = {
      "username": email,
      "password": password
    }
    console.log(body);
    const response = await fetch("/api/proxy", {
      method: "POST",
      body: JSON.stringify(body),
      headers: {
        "Content-Type": "application/json",
      }
    })
    const res = await response.json();
    console.log(res);
    if(res.status === "success"){
      // Postavi authToken u localStorage kada se uspešno uloguješ
      localStorage.setItem('authToken', 'authenticated');
      router.push("/dashboard");
    }else{
      setError("Pogrešan email ili šifra. Pokušajte ponovo.");
    }
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (error) setError(""); 
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (error) setError(""); 
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-center relative overflow-hidden">
    {/*logo u cosku*/}
      <div className="hidden lg:block absolute -bottom-[36rem] -left-72">
        <Logo className="w-[800px] h-[1000px]" />
      </div>
      
     
              <div className="w-full flex items-center justify-center p-8 relative z-10">
          <div className="w-full max-w-md mx-auto px-4 flex justify-center">
          
          {/* login forma div */}
          <div className="lg:bg-white rounded-lg lg:shadow-lg p-8 lg:border-2 border-blue-300 flex flex-col justify-center items-center lg:w-[424px] lg:h-[443px] bg-transparent w-[100dvw] h-[100dvh]" >
            {/* Logo */}
            <div className="flex items-center gap-3 mb-8">
              <Logo className="w-8 h-[53px]" />
              <LogoText className="w-[230px] h-[37px]" />
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Error poruka */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}
              
              {/* Email field */}
              <Input
                label="Username"
                type="text"
                placeholder="Unesi korisničko ime"
                value={email}
                onChange={handleEmailChange}
              />
              
              {/* Password field */}
              <Input
                label="ŠIFRA"
                type="password"
                placeholder="Unesi šifru"
                value={password}
                onChange={handlePasswordChange}
              />
              
              {/* Submit button */}
              <button
                type="submit"
                className="w-[285px] h-[50px] text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200"
                style={{
                  backgroundColor: '#07617D',
                  borderRadius: '3px'
                }}
                onClick={handleSubmit}
              >
                Nastavi
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}