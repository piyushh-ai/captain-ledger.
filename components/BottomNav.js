 "use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", icon: "⌂", label: "Home" },
  { href: "/add", icon: "+", label: "Add" },
  { href: "/history", icon: "▤", label: "History" },
  { href: "/borrow", icon: "↗", label: "Borrow" }
];

export default function BottomNav() {
  const path = usePathname();
  return <nav className="navbar">
    {links.map(item => <Link key={item.href} href={item.href} className={`nav-link ${path === item.href ? "active" : ""}`}>
      <span style={{fontSize:22,lineHeight:1}}>{item.icon}</span>{item.label}
    </Link>)}
  </nav>;
}
