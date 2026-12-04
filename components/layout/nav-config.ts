import {
  ArrowRightLeft,
  CircleCheck,
  CreditCard,
  FlagTriangleRight,
  HandHelping,
  House,
  LayoutDashboard,
  LockKeyhole,
  NotepadText,
  Package,
  Send,
  Shield,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
};

export type NavSection = {
  label: string;
  items: NavItem[];
};

/**
 * Single source of truth for navigation (sidebar, mobile drawer, breadcrumb).
 * Routes that don't have a page yet show the 404 page until they're built.
 */
export const navSections: NavSection[] = [
  {
    label: "Overview",
    items: [
      { title: "Welcome", href: "/welcome", icon: House },
      { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    label: "Customer & Identity",
    items: [
      { title: "Customer Management", href: "/customers", icon: Users },
      { title: "Account Management", href: "/accounts", icon: Wallet },
    ],
  },
  {
    label: "Operations",
    items: [
      { title: "Payment & Transfer", href: "/payments", icon: Send },
      { title: "Compliances", href: "/compliance", icon: Shield },
      { title: "Approval Center", href: "/approvals", icon: CircleCheck },
    ],
  },
  {
    label: "Core Ledger",
    items: [
      { title: "Transactions & Holds", href: "/transactions", icon: ArrowRightLeft },
      { title: "Accounting & Ledger", href: "/ledger", icon: Package },
    ],
  },
  {
    label: "Payments & Cards",
    items: [
      { title: "Card Operations", href: "/cards", icon: CreditCard },
      { title: "Direct Debit", href: "/direct-debit", icon: NotepadText },
      { title: "Bills & Collections", href: "/bills", icon: HandHelping },
    ],
  },
  {
    label: "Administration",
    items: [
      { title: "System Meta & Outlets", href: "/system", icon: House },
      { title: "Security & Auth", href: "/security", icon: LockKeyhole },
    ],
  },
  {
    label: "Developer",
    items: [{ title: "VS Core API", href: "/developer", icon: FlagTriangleRight }],
  },
];

export const isActivePath = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

export function findNavItem(pathname: string) {
  for (const section of navSections) {
    const item = section.items.find((i) => isActivePath(pathname, i.href));
    if (item) return item;
  }
}
