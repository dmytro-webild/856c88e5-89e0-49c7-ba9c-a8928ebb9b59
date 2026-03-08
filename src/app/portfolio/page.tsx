"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import FeatureCardTwentyFive from "@/components/sections/feature/FeatureCardTwentyFive";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import ContactText from "@/components/sections/contact/ContactText";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import { Droplets, Square, Layers, Trees } from "lucide-react";

export default function PortfolioPage() {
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

      <div id="portfolio-showcase" data-section="portfolio-showcase">
        <FeatureCardTwentyFive
          title="Our Flooring Portfolio"
          description="Explore our diverse collection of completed projects showcasing our expertise in residential, commercial, and office flooring installations across Sri Lanka."
          features={[
            {
              title: "SPC Flooring Projects",
              description: "Premium waterproof installations transforming modern homes and commercial spaces with durable stone plastic composite solutions.",
              icon: Droplets,
              mediaItems: [
                {
                  imageSrc:
                    "http://img.b2bpic.net/free-photo/image-windows-morden-office-building_1112-928.jpg?_wi=3",
                  imageAlt: "SPC flooring commercial installation",
                },
                {
                  imageSrc:
                    "http://img.b2bpic.net/free-photo/top-view-man-using-sand-paper-carpentry-workshop-concept_23-2148640281.jpg?_wi=3",
                  imageAlt: "SPC flooring professional finishing",
                },
              ],
            },
            {
              title: "Vinyl Flooring Solutions",
              description: "Comfortable and stylish vinyl plank installations bringing modern aesthetics and durability to residential kitchens and living spaces.",
              icon: Square,
              mediaItems: [
                {
                  imageSrc:
                    "http://img.b2bpic.net/free-photo/close-view-young-worker-laying-floor-with-laminated-flooring-boards_231208-4218.jpg?_wi=3",
                  imageAlt: "Vinyl flooring installation process",
                },
                {
                  imageSrc:
                    "http://img.b2bpic.net/free-photo/mother-child-playing-kitchen-floor-having-fun_176420-19765.jpg?_wi=3",
                  imageAlt: "Vinyl flooring family home",
                },
              ],
            },
            {
              title: "Laminate Flooring Projects",
              description: "Natural wood-look laminate installations for bedrooms and living rooms delivering affordable luxury with easy maintenance.",
              icon: Layers,
              mediaItems: [
                {
                  imageSrc:
                    "http://img.b2bpic.net/free-photo/colleagues-communicating-break_23-2147679089.jpg?_wi=3",
                  imageAlt: "Laminate flooring office space",
                },
                {
                  imageSrc:
                    "http://img.b2bpic.net/free-photo/close-up-man-cleaning-his-house_23-2148112335.jpg?_wi=3",
                  imageAlt: "Laminate flooring maintenance",
                },
              ],
            },
            {
              title: "Timber Hardwood Flooring",
              description: "Premium natural wood flooring installations adding elegance, warmth, and lasting value to luxury residential and commercial properties.",
              icon: Trees,
              mediaItems: [
                {
                  imageSrc:
                    "http://img.b2bpic.net/free-photo/woman-talking-phone-office_23-2147668940.jpg?_wi=3",
                  imageAlt: "Timber flooring luxury interior",
                },
                {
                  imageSrc:
                    "http://img.b2bpic.net/free-photo/low-angle-man-tiling-floor_23-2149344004.jpg?_wi=3",
                  imageAlt: "Timber flooring professional installation",
                },
              ],
            },
          ]}
          animationType="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="portfolio-trusted" data-section="portfolio-trusted">
        <SocialProofOne
          title="Why Our Projects Stand Out"
          description="Our portfolio represents our commitment to quality, innovation, and customer satisfaction across every flooring project."
          tag="Proven Excellence"
          textboxLayout="default"
          useInvertedBackground={false}
          names={[
            "Expert Craftsmanship",
            "Quality Materials Selection",
            "Professional Installation",
            "Project Management Excellence",
            "Customer Satisfaction Focus",
            "Timely Delivery",
            "Durability Guaranteed",
            "Post-Installation Support",
          ]}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="portfolio-cta" data-section="portfolio-cta">
        <ContactText
          text="Ready to start your next flooring project? Contact Refined Flooring today to discuss your requirements and get a personalized quotation based on your space and preferences."
          animationType="entrance-slide"
          buttons={[
            {
              text: "Request Project Consultation",
              href: "/contact",
            },
            {
              text: "Schedule Site Visit",
              href: "/contact",
            },
          ]}
          background={{
            variant: "plain",
          }}
          useInvertedBackground={false}
        />
      </div>

      <div id="portfolio-footer" data-section="portfolio-footer">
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