"use client"

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useState } from "react";
import Congrats from "@/components/Congrats";
import { waitlistAction } from "@/lib/WaitlistActions";

export default function Waitlist() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const form = e.target as HTMLFormElement;
    const emailValue = (form.elements.namedItem("email") as HTMLInputElement).value;
    setEmail(emailValue);
    try {
      await waitlistAction({ email: emailValue });
      setSubmitted(true);
    } catch (err) {
      setError(
        err && typeof err === "object" && "message" in err
          ? String((err as { message: unknown }).message)
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return <Congrats email={email} />;
  }

  return (
    <div className="flex items-center justify-center min-h-screen px-6 py-12 lg:px-12 bg-black">
      <div className="content-stretch flex flex-col lg:flex-row gap-[44px] lg:gap-[89px] items-center relative w-full max-w-[1400px]">
        {/* Phone image - shown on left for desktop, between form and features on mobile */}
        <div className="" data-name="Home 1">
          <Image alt="FlexEt App Preview" className="pointer-events-none" src='/home.png' width={270} height={50} />
        </div>
        <div className="content-stretch flex flex-col gap-[44px] items-start relative shrink-0 w-full lg:w-[733px] order-1 lg:order-2">
          <div className="backdrop-blur-[11px] backdrop-filter h-[45px] relative rounded-[62px] shrink-0 w-[186px]" data-name=".">
            <div className="h-[45px] overflow-clip relative rounded-[inherit] w-[186px]">
                <p className="absolute font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[normal] left-[calc(50%-37px)] not-italic text-[21.273px] text-nowrap text-white top-[calc(50%-12.5px)] whitespace-pre">Waitlist</p>
            </div>
            <div aria-hidden="true" className="absolute border-2 border-[rgba(255,255,255,0.33)] border-solid inset-[-1px] pointer-events-none rounded-[63px] shadow-[0px_10px_6.3px_0px_rgba(0,0,0,0.25)]" />
            </div>
          <div className="content-stretch flex flex-col gap-[19px] items-start leading-[normal] not-italic relative shrink-0 text-white w-full">
            <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold min-w-full relative shrink-0 text-[48px] w-[min-content]">Be Part of the Future of Fitness.</p>
            <p className="font-['Inter:Regular',_sans-serif] font-normal relative shrink-0 text-[21.273px] w-[701px] max-w-full">No more juggling between apps, spreadsheets, or notes. With FlexEt, everything you need is in one simple, motivating, and fun platform.</p>
            </div>
          <form
            className="flex w-full max-w-md gap-4"
            onSubmit={handleSubmit}
          >
            <Input
              type="email"
              name="email"
              required
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-full bg-black text-white placeholder-gray-500 focus:outline-none"
              disabled={loading}
            />
            <Button
              type="submit"
              className="px-6 py-2 rounded-full bg-blue-500 text-white font-semibold hover:border-4"
              disabled={loading}
            >
              {loading ? "Joining..." : "Join Waitlist"}
            </Button>
          </form>
          {error && <p className="text-red-500 mt-2">{error}</p>}
          {/* Features list shown after phone on mobile */}
          <div className="order-3 w-full">
            <div className="content-stretch flex flex-wrap font-['Figma_Hand:Regular',_sans-serif] gap-[39px] items-center not-italic relative shrink-0 text-[16px] text-center text-nowrap text-white uppercase">
            <p className="leading-[normal] relative shrink-0 whitespace-pre">Personalized</p>
            <div className="flex flex-col justify-center leading-[0] relative shrink-0">
                <p className="leading-[normal] text-nowrap whitespace-pre">.</p>
            </div>
            <p className="leading-[normal] relative shrink-0 whitespace-pre">AI Powered</p>
            <div className="flex flex-col justify-center leading-[0] relative shrink-0">
                <p className="leading-[normal] text-nowrap whitespace-pre">.</p>
            </div>
            <p className="leading-[normal] relative shrink-0 whitespace-pre">Progress Tracking</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
