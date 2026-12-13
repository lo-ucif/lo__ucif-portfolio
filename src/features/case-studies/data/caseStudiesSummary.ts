import tabibMockup from "@/assets/case-studies/mockups/al-tabib-transparent.webp";
import rokhsaMockup from "@/assets/case-studies/mockups/rokhsa-transparent.webp";
import hafezMockup from "@/assets/case-studies/mockups/7afez-transparent.webp";
import hafezLaptopLeft from "@/assets/case-studies/mockups/7afez-laptop-left.webp";
import hafezLaptopRight from "@/assets/case-studies/mockups/7afez-laptop-right.webp";
import tabibPhoneLeft from "@/assets/case-studies/mockups/phones/tabib-left.webp";
import tabibPhoneCenter from "@/assets/case-studies/mockups/phones/tabib-center.webp";
import tabibPhoneRight from "@/assets/case-studies/mockups/phones/tabib-right.webp";
import rokhsaPhoneLeft from "@/assets/case-studies/mockups/phones/rokhsa-left.webp";
import rokhsaPhoneCenter from "@/assets/case-studies/mockups/phones/rokhsa-center.webp";
import rokhsaPhoneRight from "@/assets/case-studies/mockups/phones/rokhsa-right.webp";
import tabaro3Mockup from "@/assets/case-studies/mockups/tabaro3-transparent.webp";
import tabaro3PhoneLeft from "@/assets/case-studies/mockups/phones/tabaro3-left.webp";
import tabaro3PhoneCenter from "@/assets/case-studies/mockups/phones/tabaro3-center.webp";
import tabaro3PhoneRight from "@/assets/case-studies/mockups/phones/tabaro3-right.webp";
import point43Mockup from "@/assets/case-studies/mockups/point43-transparent.webp";
import point43PhoneLeft from "@/assets/case-studies/mockups/phones/point43-left.webp";
import point43PhoneCenter from "@/assets/case-studies/mockups/phones/point43-center.webp";
import point43PhoneRight from "@/assets/case-studies/mockups/phones/point43-right.webp";
import hotelMockup from "@/assets/case-studies/mockups/hotel-transparent.webp";
import hotelLaptopLeft from "@/assets/case-studies/mockups/hotel-laptop-left.webp";
import hotelLaptopRight from "@/assets/case-studies/mockups/hotel-laptop-right.webp";
import type { CaseStudySummary } from "@/features/case-studies/types";

export const caseStudySummaries: CaseStudySummary[] = [
  {
    id: "5",
    slug: "point-43",
    title: "Point 43",
    arabicTitle: "منصة التحديات والابتكار",
    shortDescription:
      "Mobile application UI/UX design for a university educational project (discontinued) connecting Challenge Providers with Participants across challenge creation, team collaboration, solution submission, evaluation, rewards, and certificates.",
    platformType: "app",
    presentationHeading: "Mobile Presentation",
    role: "UI/UX Designer",
    methodologySummary: "UI/UX Designer · Figma · Design System · Auto Layout · Prototyping",
    targetLabel: "Context & Users",
    organization: "University Educational Project (Discontinued) · Providers, Participants & Admins",
    heroImage: point43Mockup,
    mockupImage: point43Mockup,
    phoneMockups: {
      left: point43PhoneLeft,
      center: point43PhoneCenter,
      right: point43PhoneRight,
    },
  },
  {
    id: "4",
    slug: "tabaro3-app",
    title: "App of Tabaro3",
    arabicTitle: "تطبيق تبرّع — منصة التبرع بالدم",
    shortDescription:
      "Mobile application design for an Algerian blood donation platform connecting donors and patients across 58 wilayas and 343 public hospitals with wilaya/blood-type matching, dual-mode accounts, and QR verification.",
    platformType: "app",
    role: "UI/UX Designer",
    organization: "Algerian Blood Donation Ecosystem (58 Wilayas · 343 Hospitals)",
    heroImage: tabaro3Mockup,
    mockupImage: tabaro3Mockup,
    phoneMockups: {
      left: tabaro3PhoneLeft,
      center: tabaro3PhoneCenter,
      right: tabaro3PhoneRight,
    },
    presentationHeading: "Mobile Presentation",
  },
  {
    id: "1",
    slug: "al-tabib-al-hafiz",
    title: "Al-Tabib Al-Hafiz",
    arabicTitle: "الطبيب الحافظ",
    shortDescription:
      "A digital platform designed to help medical students organize and manage their Quran memorization journey.",
    platformType: "app",
    role: "UI/UX Designer",
    organization: "Faculty of Medicine — Constantine (كلية الطب - قسنطينة)",
    heroImage: tabibMockup,
    mockupImage: tabibMockup,
    phoneMockups: {
      left: tabibPhoneLeft,
      center: tabibPhoneCenter,
      right: tabibPhoneRight,
    },
    presentationHeading: "Mobile Presentation",
    liveDemo:
      "https://www.linkedin.com/posts/ahmed-loucif-757854342_Ui/Ux Design-uidesign-uxdesign-activity-7492710718945943552-9YBE",
    linkedin:
      "https://www.linkedin.com/posts/ahmed-loucif-757854342_Ui/Ux Design-uidesign-uxdesign-activity-7492710718945943552-9YBE",
    figmaLink:
      "https://www.figma.com/design/hx4E6cZLWqvRjPWsZ5nXpN/my-portfolio?node-id=585-24",
  },
  {
    id: "3",
    slug: "7afez-web",
    title: "7afez Web Platform",
    arabicTitle: "منصة حافظ — المنظومة السحابية",
    shortDescription:
      "A dedicated cloud web platform designed to streamline Quran memorization, coordinate academic halaqat, and connect students with certified instructors.",
    platformType: "web",
    presentationHeading: "Web & Brand Presentation",
    role: "UI/UX Designer",
    organization: "Quranic Circles (المدارس القرآنية)",
    heroImage: hafezMockup,
    mockupImage: hafezMockup,
    laptopMockups: {
      left: hafezLaptopLeft,
      right: hafezLaptopRight,
    },
    liveDemo: "https://7afez.platform",
    linkedin:
      "https://www.linkedin.com/posts/ahmed-loucif-757854342_Ui/Ux Design-uidesign-uxdesign-activity-7492710718945943552-9YBE",
    figmaLink:
      "https://www.figma.com/design/hx4E6cZLWqvRjPWsZ5nXpN/my-portfolio?node-id=595-449&t=4FLL2zwFHHIvH7Z5-4",
    behanceLink: "https://www.behance.net/gallery/256578087/_",
  },
  {
    id: "2",
    slug: "rokhsa",
    title: "Rokhsa — Smart Driving School Platform",
    arabicTitle: "رخصة — منصة ذكية لمدارس تعليم السياقة",
    shortDescription:
      "A smart mobile platform that digitizes driving school operations, lesson bookings, and student tracking.",
    platformType: "app",
    role: "UI/UX Designer",
    organization: "Driving Education Ecosystem",
    heroImage: rokhsaMockup,
    mockupImage: rokhsaMockup,
    phoneMockups: {
      left: rokhsaPhoneLeft,
      center: rokhsaPhoneCenter,
      right: rokhsaPhoneRight,
    },
    presentationHeading: "Mobile Presentation",
    liveDemo: "https://lnkd.in/p/dz_eNQ82",
    figmaLink:
      "https://www.figma.com/design/hx4E6cZLWqvRjPWsZ5nXpN/my-portfolio?node-id=585-131",
    linkedin: "https://lnkd.in/p/dz_eNQ82",
  },
  {
    id: "6",
    slug: "hotel-booking",
    title: "Hotel Booking Platform",
    arabicTitle: "منصة حجز الفنادق والغرف",
    shortDescription:
      "Web platform UI/UX design completed in 2025 as a university project for hotel and room reservations—featuring hotel discovery, room inspection, multi-step payment checkout, and dedicated dashboards for guests and hotel owners.",
    platformType: "web",
    presentationHeading: "Web Presentation",
    role: "UI/UX Designer",
    methodologySummary: "UI/UX Designer · Figma · Design System · Auto Layout · Prototyping",
    targetLabel: "Context & Status",
    organization: "University Project · Completed (2025)",
    heroImage: hotelMockup,
    mockupImage: hotelMockup,
    laptopMockups: {
      left: hotelLaptopLeft,
      right: hotelLaptopRight,
    },
  },
];
