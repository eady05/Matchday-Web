"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MapPin, Users, BookOpen, User } from "lucide-react";

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Matches", href: "/matches", icon: MapPin },
  { name: "Mates", href: "/mates", icon: Users },
  { name: "Records", href: "/records", icon: BookOpen },
  { name: "My", href: "/my", icon: User },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-bottom">
      <ul className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <li key={item.name}>
              <Link
                href={item.href}
                className={`flex flex-col items-center justify-center w-16 h-full text-xs ${
                  isActive ? "text-blue-600" : "text-gray-500"
                }`}
              >
                <item.icon className={`w-6 h-6 mb-1 ${isActive ? "text-blue-600" : "text-gray-500"}`} />
                <span>{item.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}