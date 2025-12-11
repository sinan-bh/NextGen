import { CTA } from "@/components/home/cta";
import { Features } from "@/components/home/features";
import { Hero } from "@/components/home/hero";
import { Showcase } from "@/components/home/show-case";
import { Testimonials } from "@/components/home/testimonials";
import React from "react";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <Features />
      <Showcase />
      <Testimonials />
      <CTA />
    </div>
  );
}
