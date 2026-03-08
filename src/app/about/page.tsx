"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import AboutMetric from "@/components/sections/about/AboutMetric";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import ContactText from "@/components/sections/contact/ContactText";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import {
  CheckCircle,
  Building2,
  Users,
  Award,
} from "lucide-react";

export default function AboutPage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Products", id: "/products" },
    { name: "Portfolio", id: "/portfolio" },
    { name: "About", id: "/about" },
    { name: "Contact", id: "/contact" },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="mediumSmall"
      sizing="mediumLargeSizeLargeTitles"
      background="blurBottom"
      cardStyle="inset"
      primaryButtonStyle="double-inset"
      secondaryButtonStyle="solid"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple brandName="Refined Flooring" navItems={navItems} />
      </div>

      <div id="about-metrics" data-section="about-metrics">
        <AboutMetric
          title="Refined Flooring is a trusted flooring solutions provider in Sri Lanka specializing in premium flooring installations for residential and commercial projects. Our team combines high-quality materials with expert craftsmanship to create beautiful and durable floors that transform any space."
          useInvertedBackground={false}
          metrics={[
            {
              icon: CheckCircle,
              label: "Years of Excellence",
              value: "15+",
            },
            {
              icon: Building2,
              label: "Projects Completed",
              value: "500+",
            },
            {
              icon: Users,
              label: "Happy Customers",
              value: "1000+",
            },
            {
              icon: Award,
              label: "Quality Certified",
              value: "ISO 9001",
            },
          ]}
        />
      </div>

      <div id="about-values" data-section="about-values">
        <SocialProofOne
          title="Our Core Values and Mission"
          description="We are dedicated to providing flooring solutions that combine durability, design, and affordability while maintaining the highest standards of professionalism and customer service."
          tag="Our Commitment"
          textboxLayout="default"
          useInvertedBackground={false}
          names={[
            "Quality Excellence",
            "Customer Focus",
            "Professional Integrity",
            "Innovation & Design",
            "Affordable Luxury",
            "Reliable Service",
            "Sustainable Practices",
            "Community Partnership",
          ]}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="about-cta" data-section="about-cta">
        <ContactText
          text="Discover how Refined Flooring can transform your space with premium flooring solutions tailored to your unique needs and vision."
          animationType="entrance-slide"
          buttons={[
            {
              text: "Start Your Project",
              href: "/contact",
            },
            {
              text: "View Our Portfolio",
              href: "/portfolio",
            },
          ]}
          background={{
            variant: "plain",
          }}
          useInvertedBackground={false}
        />
      </div>

      <div id="about-footer" data-section="about-footer">
        <FooterLogoReveal
          logoText="Refined Flooring"
          leftLink={{
            text: "Privacy Policy",
            href: "#",
          }}
          rightLink={{
            text: "Terms of Service",
            href: "#",
          }}
        />
      </div>
    </ThemeProvider>
  );
}