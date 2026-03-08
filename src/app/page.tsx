"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import HeroBillboardTestimonial from "@/components/sections/hero/HeroBillboardTestimonial";
import AboutMetric from "@/components/sections/about/AboutMetric";
import FeatureCardTwentyFive from "@/components/sections/feature/FeatureCardTwentyFive";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import TestimonialCardTwelve from "@/components/sections/testimonial/TestimonialCardTwelve";
import ContactText from "@/components/sections/contact/ContactText";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import {
  CheckCircle,
  Building2,
  Users,
  Award,
  Droplets,
  Square,
  Layers,
  Trees,
} from "lucide-react";

export default function HomePage() {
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
          brandName="Refined Floors"
          navItems={navItems}
        />
      </div>

      <div id="home-hero" data-section="home-hero">
        <HeroBillboardTestimonial
          title="Premium Flooring Solutions for Modern Spaces"
          description="Refined Flooring delivers high-quality flooring solutions designed to elevate homes, offices, and commercial environments with durability, style, and professional installation."
          tag="Sri Lanka's Trusted Flooring Partner"
          imageSrc="http://img.b2bpic.net/free-photo/mother-son-go-around-apartment-toy-car_1157-31622.jpg"
          imageAlt="Modern flooring installation showcase"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
          background={{ variant: "plain" }}
          testimonials={[
            {
              name: "Priya Mendis",              handle: "Homeowner, Colombo",              testimonial: "Refined Flooring transformed our home with beautiful SPC flooring. Professional team and excellent work.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-beautiful-middle-aged-business-woman_1262-3085.jpg"
            },
            {
              name: "Amal Jayawardena",              handle: "Office Manager, Galle",              testimonial: "Highly recommended for office flooring projects. Great quality and fast installation.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/pretty-smiling-business-woman-standing-window_1262-1069.jpg"
            },
            {
              name: "Samantha Fernando",              handle: "Restaurant Owner, Kandy",              testimonial: "Outstanding durability and aesthetic appeal. Our customers love the new floors!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-woman-black-jacket-happy-short-haired-girl-dark-suit-widely-sincerely-smiles-isolated-background_197531-18508.jpg"
            },
            {
              name: "Roshan Silva",              handle: "Hotel Manager, Mount Lavinia",              testimonial: "Professional service from start to finish. Highly reliable and competent team.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-confident-businessman_107420-84879.jpg"
            },
          ]}
          buttons={[
            {
              text: "Get a Free Quote",              href: "/contact"
            },
            {
              text: "Book a Site Visit",              href: "/contact"
            },
          ]}
        />
      </div>

      <div id="home-about" data-section="home-about">
        <AboutMetric
          title="Refined Flooring is a trusted flooring solutions provider in Sri Lanka specializing in premium flooring installations for residential and commercial projects. Our team combines high-quality materials with expert craftsmanship to create beautiful and durable floors that transform any space."
          useInvertedBackground={false}
          metricsAnimation="blur-reveal"
          metrics={[
            {
              icon: CheckCircle,
              label: "Years of Excellence",              value: "15+"
            },
            {
              icon: Building2,
              label: "Projects Completed",              value: "500+"
            },
            {
              icon: Users,
              label: "Happy Customers",              value: "1000+"
            },
            {
              icon: Award,
              label: "Quality Certified",              value: "ISO 9001"
            },
          ]}
        />
      </div>

      <div id="home-features" data-section="home-features">
        <FeatureCardTwentyFive
          title="Our Flooring Solutions"
          description="We provide a wide range of flooring options tailored for different environments with premium quality and professional installation."
          features={[
            {
              title: "SPC Flooring",              description: "100% waterproof, scratch resistant, ideal for homes and offices. Durable and modern with realistic wood and stone designs.",              icon: Droplets,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/image-windows-morden-office-building_1112-928.jpg",                  imageAlt: "SPC flooring installation"
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/top-view-man-using-sand-paper-carpentry-workshop-concept_23-2148640281.jpg",                  imageAlt: "SPC flooring modern design"
                },
              ],
            },
            {
              title: "Vinyl Flooring",              description: "Comfortable and quiet underfoot, modern patterns and textures, affordable luxury flooring for any space.",              icon: Square,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/close-view-young-worker-laying-floor-with-laminated-flooring-boards_231208-4218.jpg",                  imageAlt: "Vinyl flooring texture"
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/mother-child-playing-kitchen-floor-having-fun_176420-19765.jpg",                  imageAlt: "Vinyl flooring installation"
                },
              ],
            },
            {
              title: "Laminate Flooring",              description: "Natural wood appearance, durable and easy to maintain, perfect for bedrooms and living rooms.",              icon: Layers,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/colleagues-communicating-break_23-2147679089.jpg",                  imageAlt: "Laminate flooring bedroom"
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/close-up-man-cleaning-his-house_23-2148112335.jpg",                  imageAlt: "Laminate flooring living area"
                },
              ],
            },
            {
              title: "Timber Flooring",              description: "Natural hardwood elegance, long-lasting premium flooring, adds warmth and value to interiors.",              icon: Trees,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/woman-talking-phone-office_23-2147668940.jpg",                  imageAlt: "Timber hardwood flooring"
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/low-angle-man-tiling-floor_23-2149344004.jpg",                  imageAlt: "Timber flooring luxury finish"
                },
              ],
            },
          ]}
          animationType="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="home-social-proof" data-section="home-social-proof">
        <SocialProofOne
          title="Why Choose Refined Flooring"
          description="We deliver premium quality, professional installation, competitive pricing, and exceptional customer service."
          tag="Trusted by Hundreds"
          textboxLayout="default"
          useInvertedBackground={false}
          names={[
            "Premium Quality Materials",            "Professional Installation Team",            "Competitive Pricing",            "Fast Project Completion",            "Modern Design Options",            "Reliable Customer Service",            "Free Consultations",            "Warranty Guaranteed"
          ]}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="home-testimonials" data-section="home-testimonials">
        <TestimonialCardTwelve
          testimonials={[
            {
              id: "1",              name: "Priya Mendis",              imageSrc: "http://img.b2bpic.net/free-photo/view-jami-ul-alfar-mosque-colombo-sri-lanka-blue-sky-backgound_181624-38434.jpg?id=15433132",              imageAlt: "Priya Mendis"
            },
            {
              id: "2",              name: "Amal Jayawardena",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-dancer-s-hand-floor_23-2148004017.jpg?id=3478800",              imageAlt: "Amal Jayawardena"
            },
            {
              id: "3",              name: "Samantha Fernando",              imageSrc: "http://img.b2bpic.net/premium-photo/purchase-pvc-vinyl-flooring-choosing-vinyl-floor-from-samples-different-colors-store-closeup-hand-holding-vinyl-board-before-shopping_858934-123.jpg?id=41105441",              imageAlt: "Samantha Fernando"
            },
            {
              id: "4",              name: "Roshan Silva",              imageSrc: "http://img.b2bpic.net/premium-photo/modern-vinyl-plank-flooring-kitchen-ar-169-style-raw-v-6-job-id-eb832885d9e046e9801e063e392c7d4c_939033-127581.jpg?id=301956265",              imageAlt: "Roshan Silva"
            },
            {
              id: "5",              name: "Chaminda Wijesinghe",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-businessman-sitting-desk-table-business-company-office_482257-16773.jpg",              imageAlt: "Chaminda Wijesinghe"
            },
            {
              id: "6",              name: "Kavya Perera",              imageSrc: "http://img.b2bpic.net/free-vector/avatar-collection_23-2147503327.jpg",              imageAlt: "Kavya Perera"
            },
          ]}
          cardTitle="Over 1000+ customers trust Refined Flooring to deliver exceptional results and premium installations"
          cardTag="Customer Testimonials"
          cardAnimation="blur-reveal"
          useInvertedBackground={false}
        />
      </div>

      <div id="home-contact-cta" data-section="home-contact-cta">
        <ContactText
          text="Ready to upgrade your space? Get a free consultation and quote from Refined Flooring today"
          animationType="entrance-slide"
          buttons={[
            {
              text: "Get Free Quote",              href: "/contact"
            },
            {
              text: "WhatsApp Us",              href: "https://wa.me/94727094754"
            },
          ]}
          background={{
            variant: "plain"
          }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="Refined Flooring"
          leftLink={{
            text: "Privacy Policy",            href: "/"
          }}
          rightLink={{
            text: "Terms of Service",            href: "/"
          }}
        />
      </div>
    </ThemeProvider>
  );
}
