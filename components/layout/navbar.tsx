"use client";

import Link from "next/link";
import { Menu, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"; // Added SheetTitle for accessibility
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "หน้าแรก", href: "/" },
    { name: "สินค้าและราคา", href: "/products" },
    { name: "บทความ", href: "/blog" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-slate-900">
          <div className="bg-slate-900 text-white p-1.5 rounded-md">
            <ShoppingBag size={20} />
          </div>
          เสื้อแท้.com
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Button asChild variant="default" className="bg-slate-900 text-white hover:bg-slate-800">
            <Link href="/contact">ขอใบเสนอราคา</Link>
          </Button>
        </nav>

        {/* Mobile Navigation (Hamburger) */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              {/* Accessibility Fix: Add Title */}
              <SheetTitle className="sr-only">เมนูหลัก</SheetTitle>
              
              <div className="flex flex-col gap-4 mt-6">
                <Link href="/" className="font-bold text-lg" onClick={() => setIsOpen(false)}>
                  เสื้อแท้.com
                </Link>
                <div className="flex flex-col gap-3">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-base font-medium text-slate-600 hover:text-slate-900"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ))}
                  <Button asChild className="mt-4 w-full bg-slate-900">
                    <Link href="/contact" onClick={() => setIsOpen(false)}>
                      ขอใบเสนอราคา
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
