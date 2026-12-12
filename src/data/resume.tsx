import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Java } from "@/components/ui/svgs/java";
import { Csharp } from "@/components/ui/svgs/csharp";
import { Svelte } from "@/components/ui/svgs/svelte";
import { TailwindCSS } from "@/components/ui/svgs/tailwindcss";
import { FastAPI } from "@/components/ui/svgs/fastapi";
import { MongoDB } from "@/components/ui/svgs/mongodb";
import { Figma } from "@/components/ui/svgs/figma";
import { Photoshop } from "@/components/ui/svgs/photoshop";
import { Miro } from "@/components/ui/svgs/miro";
import { PowerBI } from "@/components/ui/svgs/powerbi";
import { GoogleColab } from "@/components/ui/svgs/googlecolab";

export const DATA = {
  name: "Joshua Alvarez",
  initials: "JA",
  url: "https://booswaa.vercel.app/",
  location: "Philippines",
  locationLink: "https://www.google.com/maps/place/philippines",
  description:
    "a UX Designer and Software Engineer blending design thinking with technical expertise to build meaningful products.",
  summary:
    "I create experiences that feel effortless and perform flawlessly.",
  avatarUrl: "/me.png",
  resumeUrl:
    "https://docs.google.com/document/d/1x19YGJlQSojIWc45jxIlWqeLazrIMuwa2XBdp25iFn4/edit?usp=sharing",
  skills: [
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Typescript", icon: Typescript },
    { name: "Node.js", icon: Nodejs },
    { name: "Python", icon: Python },
    { name: "Go", icon: Golang },
    { name: "Postgres", icon: Postgresql },
    { name: "Docker", icon: Docker },
    { name: "Kubernetes", icon: Kubernetes },
    { name: "Java", icon: Java },
    { name: "C++", icon: Csharp },
    { name: "Svelte", icon: Svelte },
    { name: "TailwindCSS", icon: TailwindCSS },
    { name: "FastAPI", icon: FastAPI },
    { name: "MongoDB", icon: MongoDB },
    { name: "Figma", icon: Figma },
    { name: "Photoshop", icon: Photoshop },
    { name: "Miro", icon: Miro },
    { name: "PowerBI", icon: PowerBI },
    { name: "Google Colab", icon: GoogleColab },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "0kentalvarez@gmail.com",
    tel: "+63 915 883 1501",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/boosquack",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/booswaa/",
        icon: Icons.linkedin,

        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "FlyRank",
      href: "",
      badges: [],
      location: "Philippines",
      title: "Backend AI Engineering Intern",
      logoUrl: "",
      start: "2026",
      end: "2026",
      description: "",
    },
    {
      company: "Eskwelabs",
      href: "",
      badges: [],
      location: "Philippines",
      title: "Data Modelling Intern",
      logoUrl: "",
      start: "2026",
      end: "2026",
      description: "",
    },
    {
      company: "Outomation",
      href: "",
      badges: [],
      location: "Philippines",
      title: "AI/ML Data Extraction Extern",
      logoUrl: "",
      start: "2026",
      end: "2026",
      description: "",
    },
    {
      company: "Data Engineering Pilipinas",
      href: "",
      badges: [],
      location: "Philippines",
      title: "Volunteer",
      logoUrl: "",
      start: "2026",
      end: "2026",
      description: "",
    },
  ],
  education: [
    {
      school: "System Technology Institute College",
      href: "https://sti.edu.ph",
      degree: "Bachelor of Science in Computer Science (BSCS)",
      logoUrl: "/buildspace.jpg",
      start: "2023",
      end: "2027",
    },
    {
      school: "Alabel National Science High School",
      href: "https://rshsxii.edu.ph",
      degree: "High School Diploma",
      logoUrl: "/waterloo.png",
      start: "2016",
      end: "2022",
    },
  ],
  projects: [
    {
      title: "Naya",
      href: "https://nayaph.tech",
      dates: "Beta",
      status: undefined,
      active: true,
      description: "A maternal care app with daily health tracking, free on Google Play.",
      image: "/thumbs/naya.jpg",
      video: "",
    },
    {
      title: "Gabaypoz",
      href: "https://tpp.dataengineering.ph/project-gabaypoz#timeline",
      dates: "August 2026",
      status: undefined,
      active: true,
      description:
        "Exploring the best-fit college programs for Pozorrubians. An end-to-end data project by Data Engineering Pilipinas with the SK Federation of Pozorrubio and Millennials PH Pangasinan.",
      image: "/thumbs/gabaypoz.jpg",
      video: "",
    },
    {
      title: "Himmel",
      href: "",
      dates: "2026",
      status: "AppCon 2026",
      active: true,
      description:
        "A consent-based family memory archive for OFW families. People record their stories and voice while they are alive, so the ones they love have them when it matters.",
      image: "/thumbs/himmel.jpg",
      video: "",
    },
    {
      title: "noot",
      href: "",
      dates: "December 2026",
      status: "Solo project",
      active: true,
      description:
        "A workday app built around the person clocking in, with a Philippine calendar of holidays and pay days.",
      image: "/thumbs/noot.jpg",
      video: "",
    },
    {
      title: "Camiguin Trip",
      href: "",
      dates: "December 2026",
      status: "Family trip",
      active: true,
      description:
        "A phone web app for our first family trip: the five day plan, tickets and who paid for what, in one place.",
      image: "/thumbs/camiguin-trip.jpg",
      video: "",
    },
    {
      title: "latag",
      href: "",
      dates: "December 2026",
      status: "Solo project",
      active: true,
      description:
        "A task manager for small teams. One set of tasks in four views, and a suggestion that tightens a vague task before you save it.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "PostgreSQL",
        "Prisma",
        "Express",
        "Groq",
      ],
      image: "/thumbs/latag.jpg",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "HackEstate",
      dates: "August 20th - 30th, 2025",
      location: "Davao",
      description:
        "Developed a web application which helps with the operations of agents, brokers, developers to get more leads and automate tasks.",
    },
    {
      title: "ByteForward Hackathon",
      dates: "August 23rd - 27th, 2025",
      location: "Tagum",
      description:
        "Developed an application which helps MSME's from Cold Storage industry to track the products and ensures the prevention of spoilage using IoT and Logistics.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-the-north.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2019/mlh-trust-badge-2019-white.svg",
      links: [],
    },
    {
      title: "Hack The Future: Young Leaders for Asia",
      dates: "October 10th - 12th, 2025",
      location: "Online",
      description:
        "Developed Lakbayani, a gamified mobile application that bridges digital divide through collaborative actions in waste management.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/developer-week.jpg",
    },
        {
      title: "Hack-a-Thon",
      dates: "Novemeber 14th - 24th, 2023",
      location: "Online",
      description:
        "Me and my team developed a hackathon voting system of the Daedalus Community which aims to provide an efficient and transparent way to vote for future endeavors.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/developer-week.jpg",
    },
    {
      title: "Hack4Gov Mindanao Chapter",
      dates: "December 6th - 7th, 2025",
      location: "Tupi",
      description:
        "Competed on a Catch the Flag (CTF) cybersecurity competition hosted by the Department of Information and Communications Technology (DICT) Philippines.",
      icon: "public",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/firstnet.png",
      links: [],
    },
  ],
} as const;
