import React from "react";
import blendImg from "@/public/blend.png";
import odooImg from "@/public/odoo.png";
import helloImg from "@/public/hello.png";
import agsImg from "@/public/ags.png";
import inteligenciaImg from "@/public/inteligencia.png";
import jeddadermImg from "@/public/jeddaderm.png";
import vocacyImg from "@/public/vocacy.png";
import instagramImg from "@/public/instagram.png";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const projectsData = [
  {
    title: "Blend",
    description:
      "Marketing site, in English and Arabic, for a platform that brings orders from many food delivery apps into one screen. I also build the three dashboards behind it.",
    tags: ["Next.js", "Tailwind CSS", "i18n", "Shadcn/UI"],
    imageUrl: blendImg,
    link: "https://tryblend.net",
  },
  {
    title: "Odoo",
    description:
      "A bilingual company website that presents its services and the Odoo modules it can provide.",
    tags: ["React", "TypeScript", "Next.js", "Tailwind", "i18n"],
    imageUrl: odooImg,
    link: "https://odoo-orcin.vercel.app/en",
  },
  // {
  //   title: "Hello Voice",
  //   description:
  //     "A dynamic company portfolio website. that show the services they can provide like Animation and live-action videos.",
  //   tags: ["React", "TypeScript", "Next.js", "Tailwind", "Aos"],
  //   imageUrl: helloImg,
  //   link: "https://hellovoice.co.uk/",
  // },
  // {
  //   title: "AGS",
  //   description:
  //     "A dynamic school portfolio website. Visitors can explore our achievements, programs, Principal's Message, faculty profiles, Contact Us with us and more.",
  //   tags: ["React", "Next.js", "React Bootstrap", "i18n"],
  //   imageUrl: agsImg,
  //   link: "https://ags.ae/en",
  // },
  {
    title: "Inteligencia",
    description:
      "Website for a web and UI/UX design studio, with scroll animations built in GSAP.",
    tags: ["React", "Next.js", "React Bootstrap", "GSAP"],
    imageUrl: inteligenciaImg,
    link: "https://inteligencia.me/",
  },
  // {
  //   title: "jeddaderm",
  //   description:
  //     "JeddaDerm is a major gathering of international experts in dermatology and cosmetic medicine. Prepare yourself for an extraordinary experience",
  //   tags: ["React", "Next.js", "React Bootstrap", "Swiper"],
  //   imageUrl: jeddadermImg,
  //   link: "https://jeddaderm.co/",
  // },
  {
    title: "Vocacy",
    description:
      "Website for a company that builds digital learning and talent development programs.",
    tags: ["React", "Next.js", "React Bootstrap", "AOS"],
    imageUrl: vocacyImg,
    link: "https://vocacy.co.uk/",
  },
  {
    title: "Instagram clone",
    description:
      "A full-stack study project. Users can post, like, comment and follow each other.",
    tags: ["React", "Materialize CSS", "Node.js", "Express.js", "MongoDB"],
    imageUrl: instagramImg,
    link: "https://fullstack-instagram.onrender.com/login",
  },
] as const;

export const skillsData = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "React Native",
  "Redux",
  "Tailwind",
  "Shadcn/UI",
  "Bootstrap",
  "Material UI",
  "Framer Motion",
  "TanStack Query",
  "Git",
  "Node.js",
  "Express",
  "MongoDB",
] as const;

export const experiencesData = [
  {
    title: "Senior Frontend Developer",
    location: "Blend · Full-time",
    description:
      "I own the front end of three production dashboards: a cashier screen that shows orders from many delivery apps in real time, an owner portal for menus and sales across branches, and an internal admin dashboard. I also built the public website. Next.js, TypeScript, TanStack Query and Tailwind CSS.",
    icon: React.createElement(FaReact),
    date: "May 2024 - present",
  },
  {
    title: "Senior Frontend Developer",
    location: "Blue Holding Company · Full-time",
    description:
      "Built landing pages and company websites with Next.js, and the shared layer several project teams used: reusable components, form handling with React Hook Form and Yup, and data fetching with React Query.",
    icon: React.createElement(CgWorkAlt),
    date: "Nov 2022 - Apr 2024",
  },
  {
    title: "Frontend Web Developer",
    location: "Fudex EBS · Part-time",
    description:
      "Added features and redesigned pages for stock.qvm.parts, an automotive parts inventory platform, using React, Redux and Material UI.",
    icon: React.createElement(CgWorkAlt),
    date: "Sep 2022 - Nov 2022",
  },
  {
    title: "Frontend Web Developer",
    location: "Sphinx Publishing Company · Full-time",
    description:
      "Built educational games and interactive stories used by children in Kuwait, Egypt and Greece. Became team lead after a year and a half, leading five front-end developers.",
    icon: React.createElement(CgWorkAlt),
    date: "Jul 2020 - Nov 2022",
  },
  {
    title: "Frontend Web Developer",
    location: "NatterSearch · Part-time",
    description:
      "Built the front end of a mentorship platform that connects senior engineers with junior and mid-level developers through live video sessions, using React, Firebase and Agora.",
    icon: React.createElement(CgWorkAlt),
    date: "Jul 2021 - Mar 2022",
  },
  // {
  //   title: "Information Technology Institute (ITI)",
  //   location: "Alexandria, Eg",
  //   description:
  //     "I graduated after 3 months of studying. I immediately found a job as a front-end developer.",
  //   icon: React.createElement(LuGraduationCap),
  //   date: "Nov 2019 - Feb 2020",
  // },
] as const;
