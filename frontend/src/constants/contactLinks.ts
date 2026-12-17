import { FaLinkedinIn, FaGithub, FaMedium, FaFigma } from "react-icons/fa";
import { MdOutlineAlternateEmail } from "react-icons/md";

export const contactLinks = [
  {
    label: "Email",
    href: "mailto:omkar.frontenddev@gmail.com",
    icon: MdOutlineAlternateEmail,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/omkarbokil/",
    icon: FaLinkedinIn,
  },
  {
    label: "GitHub",
    href: "https://github.com/omkar-frontend",
    icon: FaGithub,
  },
  {
    label: "Medium",
    href: "https://medium.com/@omkar.frontenddev",
    icon: FaMedium,
  },
  {
    label: "Figma",
    href: "https://www.figma.com/@omkar54",
    icon: FaFigma,
  },
] as const;
