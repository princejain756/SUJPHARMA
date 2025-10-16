"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronDown,
  Phone,
  Mail,
  ShoppingCart,
  User,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const TopBar = () => (
  <div className="bg-[#f5f6f7] py-2 text-xs text-[#333] font-body hidden lg:block">
    <div className="container mx-auto flex justify-between items-center">
      <p>Welcome to Apothecare Specialities Pvt Ltd Online Store!</p>
      <ul className="flex items-center space-x-6">
        <li>
          <Link href="/faqs" className="hover:text-primary transition-colors">
            FAQs
          </Link>
        </li>
        <li>
          <Link href="/contact" className="hover:text-primary transition-colors">
            Contact Us
          </Link>
        </li>
      </ul>
    </div>
  </div>
);

const NavigationHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    {
      name: "Category",
      dropdown: true,
      items: [
        { name: "Anti Cancer", href: "/categories/anti-cancer" },
        { name: "Antibiotics", href: "/categories/antibiotics" },
        { name: "Transplant", href: "/categories/transplant-1" },
        { name: "Anti viral", href: "/categories/anti-viral" },
        { name: "Anemia", href: "/categories/anaemia" },
      ],
    },
    { name: "About", href: "/about" },
    { name: "Read Our Blogs", href: "/blogs" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <TopBar />
      <header
        className={cn(
          "sticky top-0 z-50 w-full bg-white transition-shadow duration-300 font-body",
          isScrolled && "shadow-[0_10px_30px_0_rgba(0,0,0,0.08)]"
        )}
      >
        <div className="container mx-auto flex h-20 items-center justify-between">
          <div className="flex items-center">
            <Link href="/">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/logo-1.webp?"
                alt="ApotheCare Logo"
                width={140}
                height={35}
                priority
              />
            </Link>
          </div>

          <nav className="mx-auto hidden lg:block">
            <ul className="flex items-center space-x-8">
              {navItems.map((item) =>
                item.dropdown ? (
                  <li key={item.name} className="group">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          className="p-0 text-base font-normal text-[#333333] hover:bg-transparent hover:text-primary focus-visible:ring-0 focus-visible:ring-offset-0 data-[state=open]:text-primary"
                        >
                          {item.name}
                          <ChevronDown className="ml-1 h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        {item.items?.map((subItem) => (
                          <DropdownMenuItem key={subItem.name} asChild>
                            <Link href={subItem.href}>{subItem.name}</Link>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </li>
                ) : (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-base text-[#333333] hover:text-primary transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className="flex items-center space-x-4 xl:space-x-6">
            <div className="hidden xl:flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Phone className="h-6 w-6 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Call Us</p>
                  <a href="tel:+916363826363" className="text-sm font-semibold text-[#333333] hover:text-primary transition-colors">
                    +91 63638 26363
                  </a>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-6 w-6 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Email Us</p>
                  <a href="mailto:customersupport@apothecare.in" className="text-sm font-semibold text-[#333333] hover:text-primary transition-colors">
                    customersupport@apothecare.in
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
               <Link href="/cart" className="relative p-2">
                <ShoppingCart className="h-6 w-6 text-[#333333]" />
                <span className="absolute top-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                  0
                </span>
              </Link>
               <Button asChild variant="ghost" className="p-0 hover:bg-transparent">
                  <Link href="/login" className="flex items-center space-x-2 p-2 text-[#333333] hover:text-primary transition-colors">
                    <User className="h-6 w-6" />
                    <span className="hidden md:inline text-base">Login</span>
                  </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default NavigationHeader;