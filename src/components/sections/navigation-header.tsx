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
  Heart,
  Shuffle,
  Search,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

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
    <header
      className={cn(
        "sticky top-0 z-50 w-full bg-white transition-shadow duration-300 font-body",
        isScrolled && "shadow-[0_10px_30px_0_rgba(0,0,0,0.08)]"
      )}
    >
      {/* Main header row: logo, search, icons */}
      <div className="container mx-auto flex items-center justify-between py-4">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/">
            <Image
              src="/assets/Sujal-Pharma-logo.png"
              alt="Sujal Pharma Logo"
              width={150}
              height={40}
              priority
            />
          </Link>
        </div>

        {/* Search bar */}
        <div className="hidden lg:flex flex-1 max-w-3xl mx-6">
          <InputGroup className="h-12 w-full items-center rounded-xl bg-[#efeff1] border-0 px-2">
            <InputGroupInput
              placeholder="Search Your Speciality Medicines..."
              className="h-12 rounded-xl border-0 bg-transparent px-4 text-base placeholder:text-gray-500 focus-visible:ring-0"
            />
            <InputGroupButton
              size="icon-sm"
              className="text-[#4b5563] hover:text-primary"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </InputGroupButton>
          </InputGroup>
        </div>

        {/* Icon group and login */}
        <div className="hidden md:flex items-center gap-5">
          {/* Compare */}
          <Link href="#" className="relative">
            <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[11px] font-bold text-[#6b5b95] shadow-sm">0</span>
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white">
              <Shuffle className="h-5 w-5" />
            </div>
          </Link>
          {/* Wishlist */}
          <Link href="#" className="relative">
            <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[11px] font-bold text-[#6b5b95] shadow-sm">0</span>
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white">
              <Heart className="h-5 w-5" />
            </div>
          </Link>
          {/* Cart */}
          <Link href="/cart" className="relative">
            <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[11px] font-bold text-[#6b5b95] shadow-sm">0</span>
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white">
              <ShoppingCart className="h-5 w-5" />
            </div>
          </Link>
          {/* Total price */}
          <div className="hidden xl:block leading-tight text-[#333]">
            <div className="text-[12px] tracking-wide">TOTAL PRICE</div>
            <div className="text-base font-semibold">₹0</div>
          </div>
          {/* Login */}
          <Button asChild variant="ghost" className="p-0 hover:bg-transparent">
            <Link href="/login" className="flex items-center gap-3 text-[#333] hover:text-primary">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ececf2]">
                <User className="h-6 w-6 text-[#9aa0a6]" />
              </span>
              <span className="hidden md:inline text-base">Login</span>
            </Link>
          </Button>
        </div>
      </div>

      {/* Navigation row: links + contact */}
      <div className="w-full border-t border-b border-gray-100">
        <div className="container mx-auto flex h-16 items-center justify-between">
          <nav className="hidden lg:block">
            <ul className="flex items-center space-x-14">
              {navItems.map((item) =>
                item.dropdown ? (
                  <li key={item.name} className="group">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          className="p-0 text-[20px] tracking-[0.1px] font-semibold text-[#555555] hover:bg-transparent hover:text-primary focus-visible:ring-0 focus-visible:ring-offset-0 data-[state=open]:text-primary"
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
                      className="text-[20px] tracking-[0.1px] font-semibold text-[#555555] hover:text-primary transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className="hidden xl:flex items-center gap-8">
            <div className="flex items-center gap-3">
              <Phone className="h-6 w-6 text-primary" />
              <div>
                <p className="text-[12px] text-muted-foreground leading-tight">Call Us</p>
                <a
                  href="tel:+916363826363"
                  className="text-base font-semibold text-[#333333] hover:text-primary transition-colors"
                >
                  +91 63638 26363
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-6 w-6 text-primary" />
              <div>
                <p className="text-[12px] text-muted-foreground leading-tight">Email Us</p>
                <a
                  href="mailto:customersupport@sujal-pharma.in"
                  className="text-base font-semibold text-[#333333] hover:text-primary transition-colors"
                >
                  customersupport@sujal-pharma.in
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavigationHeader;
