"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TeamCardTen from '@/components/sections/team/TeamCardTen';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="mediumSizeLargeTitles"
        background="grid"
        cardStyle="subtle-shadow"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Team",
          id: "team",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="KishDigital"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "gradient-bars",
      }}
      title="Elevating Brands through Premium Digital Craft"
      description="At KishDigital, we blend artistic vision with cutting-edge data strategy to deliver world-class growth."
      buttons={[
        {
          text: "Start Project",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/3d-render-network-communications-design-structure-with-connecting-lines-dots_1048-13854.jpg"
      imageAlt="3d abstract digital marketing"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/closeup-serious-business-leader-sitting_1262-4831.jpg",
          alt: "Executive Lead",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-businessman-with-folded-arms-looking-camera_23-2147955314.jpg",
          alt: "Strategy Lead",
        },
        {
          src: "http://img.b2bpic.net/free-photo/confident-entrepreneur-satisfied-with-own-success_1163-5474.jpg",
          alt: "Marketing Lead",
        },
        {
          src: "http://img.b2bpic.net/free-photo/senior-businessman-with-arms-crossed-outside-modern-office-building_1139-1074.jpg",
          alt: "Operations Lead",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-festive-plump-male-eyeglasses-bow-tie-dark-grey-background_613910-13747.jpg",
          alt: "Creative Lead",
        },
      ]}
      avatarText="Trusted by over 500+ global brands"
      marqueeItems={[
        {
          type: "text",
          text: "High Performance Analytics",
        },
        {
          type: "text",
          text: "Global Scaling Strategies",
        },
        {
          type: "text",
          text: "Next-Gen SEO Frameworks",
        },
        {
          type: "text",
          text: "Data-Driven Creative",
        },
        {
          type: "text",
          text: "Enterprise Growth Models",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardSix
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          title: "Data-Driven SEO",
          description: "Precision ranking strategies that dominate search engines.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-black-woman-using-tablet-browsing-typing-it-standing-living-room-late-night-taking-break-african-freelancer-using-modern-technology-network-wireless-doing-overtime_482257-13608.jpg",
          imageAlt: "3d marketing analytics icon",
        },
        {
          title: "Growth Marketing",
          description: "High-velocity lead acquisition through smart paid media.",
          imageSrc: "http://img.b2bpic.net/free-photo/view-3d-space-rocket-model_23-2151113230.jpg",
          imageAlt: "3d business growth rocket",
        },
        {
          title: "Strategic Branding",
          description: "Crafting premium visual identities that resonate deeply.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-view-puzzle-pieces_23-2150499258.jpg",
          imageAlt: "social media network 3d",
        },
      ]}
      title="Our Specialized Agency Services"
      description="Premium digital solutions tailored to amplify your brand's market reach."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "150%",
          title: "Avg ROI Growth",
          items: [
            "SaaS sectors",
            "E-commerce",
            "Lead Gen",
          ],
        },
        {
          id: "m2",
          value: "20M+",
          title: "Impressions Delivered",
          items: [
            "Tier 1 Networks",
            "Display",
            "Search",
          ],
        },
        {
          id: "m3",
          value: "450+",
          title: "Campaigns Launched",
          items: [
            "Global Markets",
            "Localized",
            "Niche",
          ],
        },
      ]}
      title="Impact in Numbers"
      description="Proven performance metrics for ambitious global clients."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardTen
      useInvertedBackground={true}
      title="The Minds Behind KishDigital"
      tag="Our Experts"
      membersAnimation="blur-reveal"
      members={[
        {
          id: "t1",
          name: "Arjun Sharma",
          imageSrc: "http://img.b2bpic.net/free-photo/multiethnic-colleagues-pitching-investment-strategy-manager_482257-123615.jpg",
          imageAlt: "professional team portrait",
        },
        {
          id: "t2",
          name: "Meera Rao",
          imageSrc: "http://img.b2bpic.net/free-photo/diverse-business-leaders-sharing-their-expertise-new-collaboration-opportunity-discussing_482257-132123.jpg",
          imageAlt: "professional team portrait",
        },
        {
          id: "t3",
          name: "Vikram Seth",
          imageSrc: "http://img.b2bpic.net/free-photo/group-graphic-designers-using-digital-tablet_1170-772.jpg",
          imageAlt: "professional team portrait",
        },
        {
          id: "t4",
          name: "Priya Das",
          imageSrc: "http://img.b2bpic.net/free-photo/teammates-working-late-office_23-2148991364.jpg",
          imageAlt: "professional team portrait",
        },
      ]}
      memberVariant="card"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          imageSrc: "http://img.b2bpic.net/free-photo/senior-businessman-walking-outside-modern-office-building_1139-1079.jpg",
        },
        {
          id: "2",
          name: "Michael Chen",
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-young-african-man-isolated_171337-9759.jpg",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-man-black-suit_23-2148401442.jpg",
        },
        {
          id: "4",
          name: "David Kim",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-confident-business-woman-with-executive-job-working-with-management-marketing-statistics-computer-office-worker-analyzing-research-charts-data-reports_482257-41126.jpg",
        },
        {
          id: "5",
          name: "Lisa Wong",
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-sexy-woman-dressed-elegant-tuxedo-suit-walking-city-summer-autumn-day_285396-8004.jpg",
        },
      ]}
      cardTitle="Success Stories"
      cardTag="Client Voices"
      cardAnimation="blur-reveal"
    />
  </div>

  <div id="proof" data-section="proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Microsoft",
        "Google",
        "Amazon",
        "Salesforce",
        "Adobe",
        "Shopify",
        "HubSpot",
      ]}
      title="Trusted by Industry Innovators"
      description="Collaborating with market-leading brands globally."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "How do you define success?",
          content: "We measure success through tangible ROI and long-term brand equity growth.",
        },
        {
          id: "f2",
          title: "What is the typical engagement timeframe?",
          content: "We recommend a 6-month cycle to optimize campaigns and achieve maximum market penetration.",
        },
        {
          id: "f3",
          title: "Do you work with startups?",
          content: "We work with both ambitious startups and established enterprises looking for disruptive growth.",
        },
      ]}
      title="Agency FAQs"
      description="Get answers about our processes and growth frameworks."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Contact Us"
      title="Ready to scale?"
      description="Let's build something extraordinary for your brand."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="KishDigital"
      columns={[
        {
          title: "Agency",
          items: [
            {
              label: "About",
              href: "#",
            },
            {
              label: "Team",
              href: "#",
            },
          ],
        },
        {
          title: "Work",
          items: [
            {
              label: "Services",
              href: "#",
            },
            {
              label: "Case Studies",
              href: "#",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "Email",
              href: "#",
            },
            {
              label: "LinkedIn",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
