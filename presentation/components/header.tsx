"use client";

import { Heart, Sparkles } from "lucide-react";

interface HeaderProps {
  wishlistCount: number;
}

export default function Header({ wishlistCount }: HeaderProps) {
  return (
    <header id="header" className="text-white py-8 px-4 ">
      <div className="max-w-7xl mx-auto relative">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-2 px-4 py-2 rounded-full">
          <Heart className="w-5 h-5 fill-white" />
          <span className="font-semibold">{wishlistCount}</span>
        </div>
        <div className="flex items-center justify-center gap-3">
          <div className="text-3xl hidden md:block">🎄</div>
          <div className="inline-flex items-center gap-3">
            <Sparkles className="text-red-300 hidden md:block" size={28} />
            <h1 className="text-lg md:text-3xl font-bold text-balance text-center">
              Christmas Wishlist
            </h1>
            <Sparkles className="text-red-300 hidden md:block" size={28} />
          </div>
        </div>
      </div>
    </header>
  );
}
