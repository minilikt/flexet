import React from "react";
import { Check } from "lucide-react";

export default function Congrats({ email }: { email: string }) {
  return (
    <>
      <div className="absolute top-0 left-0 w-full h-full bg-[#090808]" />

      <div className="absolute top-[89px] left-[245px] w-[950px] h-[450px] bg-[#2196f3] rounded-[475px/311px] blur-[259.17px] opacity-50" />

    <div className="flex flex-col items-center justify-center gap-8 absolute inset-0 z-10 px-4">
      <div className="flex items-center justify-center w-20 h-20 mb-4 bg-[#0E293F]  rounded-full shadow-lg">
        <Check className="text-white w-10 h-10" />
      </div>

      <p className="text-white text-center text-4xl font-extrabold md:text-4xl">
        You&apos;re on the list {email}!
      </p>

      <p className="text-center text-white max-w-md">
        Thanks for joining early. We&apos;ll keep you updated with sneak peeks
        and launch news.
      </p>
    </div>
    </>
  );
}
