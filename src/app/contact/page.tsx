"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import ContactText from "@/components/sections/contact/ContactText";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";

export default function ContactPage() {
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
        <NavbarStyleApple
          brandName="Refined Flooring"
          navItems={navItems}
        />
      </div>

      <div id="contact-cta" data-section="contact-cta">
        <ContactText
          text="Ready to transform your space with premium flooring? Contact Refined Flooring today for a free consultation and competitive quotation. Our professional team is here to help you find the perfect flooring solution."
          animationType="entrance-slide"
          buttons={[
            {
              text: "Get Free Quote",
              href: "/contact",
            },
            {
              text: "WhatsApp Us",
              href: "https://wa.me/94727094754",
            },
          ]}
          background={{
            variant: "plain",
          }}
          useInvertedBackground={false}
        />
      </div>

      <div id="contact-inquiry" data-section="contact-inquiry">
        <ContactText
          text="Have questions about our flooring options? Let's discuss your project requirements and provide you with the best solution tailored to your needs and budget."
          animationType="reveal-blur"
          buttons={[
            {
              text: "Schedule Consultation",
              href: "/contact",
            },
            {
              text: "View Portfolio",
              href: "/portfolio",
            },
          ]}
          background={{
            variant: "plain",
          }}
          useInvertedBackground={false}
        />
      </div>

      <div id="contact-support" data-section="contact-support">
        <ContactText
          text="Our customer support team is available to assist you with any inquiries about our services, products, or project timelines. We're committed to making your flooring experience exceptional."
          animationType="background-highlight"
          buttons={[
            {
              text: "Contact Support",
              href: "/contact",
            },
            {
              text: "Email Us",
              href: "https://example.com",
            },
          ]}
          background={{
            variant: "plain",
          }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="Refined Flooring"
          leftLink={{
            text: "Privacy Policy",
            href: "/",
          }}
          rightLink={{
            text: "Terms of Service",
            href: "/",
          }}
        />
      </div>
    </ThemeProvider>
  );
}