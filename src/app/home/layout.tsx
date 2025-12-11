import { Footer } from "@/components/home/footer";
import { Navbar } from "@/components/home/navbar";
import React from "react";

export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="hide-scrollbar">
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}
