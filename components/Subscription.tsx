"use client";

import { useState } from "react";
import BgImage from "@/public/src/Banner.jpg";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

function Subscription() {
  const [email, setEmail] = useState("");
  return (
    <section
      id="newsletter"
      className="container max-w-7xl w-full flex flex-col md:flex-row gap-6 md:gap-0 justify-between px-9 py-[60px]  relative mx-auto"
      style={{
        backgroundColor: "#9F9A9A",
      }}
    >
      <div className="space-y-3 text-white z-10">
        <h1 className="text-4xl font-bold">Stay in Style</h1>
        <p className="text-sm text-wrap max-w-[350px]">
          Subscribe to our newsletter and get exclusive access to new
          collections, style tips, and special offers.
        </p>
      </div>
      <div className="z-10 flex gap-x-3">
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="bg-white min-w-16 py-3 "
        />
        <Button className="" variant="outline">
          Subscribe
        </Button>
      </div>

      {/* backgroundColor */}
      <div
        className="-z-10"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `url(${BgImage.src})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.2,
          zIndex: 0,
        }}
      />
    </section>
  );
}

export default Subscription;
