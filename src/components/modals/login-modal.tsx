"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogOverlay,
  DialogClose,
  DialogPortal,
} from "@radix-ui/react-dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

interface LoginModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function LoginModal({ isOpen, onOpenChange }: LoginModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogContent
          onInteractOutside={(e) => e.preventDefault()}
          className="fixed left-1/2 top-1/2 z-50 w-full max-w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-lg border-none bg-background p-[30px] shadow-[0_8px_32px_rgba(0,0,0,0.15)] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg md:w-full"
        >
          <DialogClose asChild>
            <button
              className="absolute right-[15px] top-[15px] z-20 flex h-[35px] w-[35px] items-center justify-center rounded-full bg-white text-black shadow-[0_5px_12px_rgba(0,0,0,0.2)] ring-offset-background transition-opacity hover:opacity-100 focus:outline-none disabled:pointer-events-none"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </DialogClose>
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/icons/user-1.png?"
                alt="User Icon"
                width={40}
                height={40}
              />
            </div>

            <h2 className="font-display text-[28px] font-semibold leading-tight text-brand-deep-purple mb-6">
              Hello!
            </h2>

            <form className="w-full space-y-4">
              <div className="flex">
                <span className="inline-flex h-12 items-center rounded-l-md border border-r-0 border-input bg-muted px-4 text-base text-muted-foreground">
                  +91
                </span>
                <Input
                  type="tel"
                  placeholder="Phone Number"
                  className="h-12 rounded-l-none text-base"
                />
              </div>

              <Button
                type="submit"
                className="w-full h-12 text-button font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Send OTP
              </Button>
            </form>

            <div className="flex items-start space-x-3 mt-6 text-left">
              <Checkbox id="terms" className="mt-1" />
              <label
                htmlFor="terms"
                className="text-caption leading-snug text-muted-foreground"
              >
                By clicking, I accept the{" "}
                <Link
                  href="/terms-and-conditions"
                  className="text-primary hover:underline"
                >
                  Terms of Services
                </Link>{" "}
                &amp;{" "}
                <Link
                  href="/privacy-policy"
                  className="text-primary hover:underline"
                >
                  Privacy Policy
                </Link>
              </label>
            </div>
          </div>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
}