import type { IconType } from "react-icons";
import { FiGithub, FiLinkedin, FiInstagram, FiMail } from "react-icons/fi";
import { FaDiscord } from "react-icons/fa";

export interface SocialLink {
  key: string;
  label: string;
  href: string;
  icon: IconType;
  /** Whether the link points to an external site (opens in a new tab). */
  external: boolean;
  /** Hover accent applied to the icon inside the labelled connector buttons. */
  iconHoverClass: string;
  /** Hover accent applied to the compact footer icons. */
  footerHoverClass: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    key: "github",
    label: "GITHUB",
    href: "https://github.com/craten54",
    icon: FiGithub,
    external: true,
    iconHoverClass: "group-hover:text-emerald-500 dark:group-hover:text-emerald-400",
    footerHoverClass: "hover:text-emerald-500 dark:hover:text-emerald-400",
  },
  {
    key: "linkedin",
    label: "LINKEDIN",
    href: "https://www.linkedin.com/in/stan-fredheric-tenszchii/",
    icon: FiLinkedin,
    external: true,
    iconHoverClass: "group-hover:text-cyan-500 dark:group-hover:text-cyan-400",
    footerHoverClass: "hover:text-cyan-500 dark:hover:text-cyan-400",
  },
  {
    key: "instagram",
    label: "INSTAGRAM",
    href: "https://www.instagram.com/unknown__t_e_n/",
    icon: FiInstagram,
    external: true,
    iconHoverClass: "group-hover:text-pink-500 dark:group-hover:text-pink-400",
    footerHoverClass: "hover:text-pink-500 dark:hover:text-pink-400",
  },
  {
    key: "discord",
    label: "DISCORD",
    href: "https://discord.com/users/1439953365294514209",
    icon: FaDiscord,
    external: true,
    iconHoverClass: "group-hover:text-indigo-500 dark:group-hover:text-indigo-400",
    footerHoverClass: "hover:text-indigo-500 dark:hover:text-indigo-400",
  },
  {
    key: "email",
    label: "EMAIL",
    href: "mailto:standhric2024@gmail.com",
    icon: FiMail,
    external: false,
    iconHoverClass: "group-hover:text-amber-500 dark:group-hover:text-amber-400",
    footerHoverClass: "hover:text-amber-500 dark:hover:text-amber-400",
  },
];
