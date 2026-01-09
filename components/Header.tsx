"use client";

import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import { Menu, ShoppingBagIcon, User } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

function Header() {
  return (
    <header className="shadow-2xl sticky top-0 z-50 bg-white">
      <div className="container max-w-7xl w-full mx-auto flex justify-between py-6 px-4 items-center">
        {/* Logo */}
        <div>
          <h1 className="text-4xl font-bold">Brand</h1>
        </div>
        {/* Navigation */}
        <nav className="md:flex md:text-2xl hidden gap-12 text-xs md:font-sm">
          <Link
            href="#collection"
            className="hover:font-semibold transition-all delay-200 ease-in-out"
          >
            collection
          </Link>
          <Link
            href="#about"
            className="hover:font-semibold transition-all delay-200 ease-in-out"
          >
            about
          </Link>
          <Link
            href="#newsletter"
            className="hover:font-semibold transition-all delay-200 ease-in-out"
          >
            newsletter
          </Link>
        </nav>
        {/* Actions */}
        <div className="flex gap-6 items-center">
          <ShoppingBagIcon className="w-6" />
          <SignedOut>
            <SignInButton mode="modal">
              <Button variant="outline">
                <User className="w-5 h-5" />
                <h1>Sign in</h1>
              </Button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <UserButton
              afterSwitchSessionUrl="/"
              appearance={{
                elements: {
                  avatarBox: "h-9 w-9",
                },
              }}
            />
          </SignedIn>
          <Menu className="w-6 block md:hidden" />
        </div>
      </div>
    </header>
  );
}

export default Header;
