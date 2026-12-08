export interface NavItem {
  id: string;
  label: string;
  href: string;
  sectionNumber: string;
}

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { id: "home", label: "Home", href: "/#home", sectionNumber: "01" },
  { id: "about", label: "About", href: "/#about", sectionNumber: "02" },
  {
    id: "education",
    label: "Education",
    href: "/#education",
    sectionNumber: "03",
  },
  { id: "skills", label: "Skills", href: "/#skills", sectionNumber: "04" },
  {
    id: "projects",
    label: "Projects",
    href: "/#projects",
    sectionNumber: "05",
  },
  {
    id: "experience",
    label: "Experience",
    href: "/#experience",
    sectionNumber: "06",
  },
  {
    id: "achievements",
    label: "Achievements",
    href: "/#achievements",
    sectionNumber: "07",
  },
  { id: "resume", label: "Resume", href: "/#resume", sectionNumber: "08" },
  { id: "contact", label: "Contact", href: "/#contact", sectionNumber: "09" },
] as const;
