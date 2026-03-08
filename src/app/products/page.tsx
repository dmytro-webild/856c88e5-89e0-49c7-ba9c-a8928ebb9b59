"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import HeroBillboardTestimonial from "@/components/sections/hero/HeroBillboardTestimonial";
import FeatureCardTwentyFive from "@/components/sections/feature/FeatureCardTwentyFive";
import ContactText from "@/components/sections/contact/ContactText";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import Link from "next/link";
import {
  Droplets,
  Square,
  Layers,
  Trees,
} from "lucide-react";

export default function ProductsPage() {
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

      <div id="products-hero" data-section="products-hero">
        <HeroBillboardTestimonial
          title="Our Premium Flooring Product Range"
          description="Explore our comprehensive collection of flooring solutions designed to meet every style, budget, and durability requirement for residential and commercial spaces."
          tag="High-Quality Materials"
          imageSrc="http://img.b2bpic.net/free-photo/mother-son-go-around-apartment-toy-car_1157-31622.jpg?_wi=2"
          imageAlt="Premium flooring product showcase"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
          testimonials={[
            {
              name: "Priya Mendis",
              handle: "Homeowner, Colombo",
              testimonial: "The SPC flooring is incredibly durable and looks amazing in our living room!",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-beautiful-middle-aged-business-woman_1262-3085.jpg?_wi=2",
            },
            {
              name: "Amal Jayawardena",
              handle: "Office Manager, Galle",
              testimonial: "Perfect for high-traffic commercial spaces. Excellent quality and finish.",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/pretty-smiling-business-woman-standing-window_1262-1069.jpg?_wi=2",
            },
            {
              name: "Samantha Fernando",
              handle: "Restaurant Owner, Kandy",
              testimonial: "The vinyl flooring is ideal for our kitchen. Easy to clean and beautiful!",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-woman-black-jacket-happy-short-haired-girl-dark-suit-widely-sincerely-smiles-isolated-background_197531-18508.jpg?_wi=2",
            },
          ]}
          buttons={[
            { text: "Request Sample", href: "/contact" },
            { text: "Get Price Quote", href: "/contact" },
          ]}
          background={{ variant: "plain" }}
        />
      </div>

      <div id="products-showcase" data-section="products-showcase">
        <FeatureCardTwentyFive
          title="Flooring Product Collections"
          description="Each product line offers unique benefits, aesthetics, and performance characteristics to match your specific needs and preferences."
          features={[
            {
              title: "SPC Flooring (Stone Plastic Composite)",
              description: "The most modern and durable option. 100% waterproof, scratch-resistant, and maintenance-free. Perfect for kitchens, bathrooms, and high-traffic areas. Realistic wood and stone designs available.",
              icon: Droplets,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/image-windows-morden-office-building_1112-928.jpg?_wi=2",
                  imageAlt: "SPC flooring waterproof quality",
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/top-view-man-using-sand-paper-carpentry-workshop-concept_23-2148640281.jpg?_wi=2",
                  imageAlt: "SPC flooring installation detail",
                },
              ],
            },
            {
              title: "Vinyl Flooring (Luxury Vinyl Plank)",
              description: "Comfortable, quiet underfoot experience with contemporary aesthetic. Affordable luxury option with diverse color and texture choices. Excellent for bedrooms, living spaces, and commercial areas.",
              icon: Square,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/close-view-young-worker-laying-floor-with-laminated-flooring-boards_231208-4218.jpg?_wi=2",
                  imageAlt: "Vinyl flooring comfort underfoot",
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/mother-child-playing-kitchen-floor-having-fun_176420-19765.jpg?_wi=2",
                  imageAlt: "Vinyl flooring family friendly",
                },
              ],
            },
            {
              title: "Laminate Flooring",
              description: "Natural wood appearance at an affordable price point. Durable and easy to maintain with quick installation. Ideal for bedrooms, living rooms, and commercial offices.",
              icon: Layers,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/colleagues-communicating-break_23-2147679089.jpg?_wi=2",
                  imageAlt: "Laminate flooring natural look",
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/close-up-man-cleaning-his-house_23-2148112335.jpg?_wi=2",
                  imageAlt: "Laminate flooring easy maintenance",
                },
              ],
            },
            {
              title: "Premium Timber Flooring",
              description: "Authentic hardwood elegance that adds timeless value to any space. Long-lasting with exceptional warmth and natural character. Premium choice for luxury residential and commercial interiors.",
              icon: Trees,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/woman-talking-phone-office_23-2147668940.jpg?_wi=2",
                  imageAlt: "Timber flooring luxury finish",
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/low-angle-man-tiling-floor_23-2149344004.jpg?_wi=2",
                  imageAlt: "Timber flooring premium quality",
                },
              ],
            },
          ]}
          animationType="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="products-cta" data-section="products-cta">
        <ContactText
          text="Interested in our flooring products? Schedule a consultation with our specialists to discuss your project requirements and receive a customized quotation."
          animationType="entrance-slide"
          buttons={[
            { text: "Schedule Consultation", href: "/contact" },
            { text: "View Portfolio", href: "/portfolio" },
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="products-footer" data-section="products-footer">
        <FooterLogoReveal
          logoText="Refined Flooring"
          leftLink={{ text: "Privacy Policy", href: "#" }}
          rightLink={{ text: "Terms of Service", href: "#" }}
        />
      </div>
    </ThemeProvider>
  );
}