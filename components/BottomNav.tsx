"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MapPin, Users, BookOpen, User } from "lucide-react";

const navItems = [
  { name: "홈", href: "/", icon: Home },
  { name: "경기", href: "/matches", icon: MapPin },
  { name: "메이트", href: "/mates", icon: Users },
  { name: "기록", href: "/records", icon: BookOpen },
  { name: "마이페이지", href: "/my", icon: User },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur border-t border-gray-200 safe-area-bottom">
      <ul className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.name}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={[
                  "flex flex-col items-center justify-center w-16 h-12 rounded-xl text-[11px] transition-colors",
                  isActive
                    ? "text-cyan-700 bg-cyan-50"
                    : "text-gray-500 hover:text-gray-700",
                ].join(" ")}
              >
                <item.icon className="w-6 h-6 mb-1" />
                <span>{item.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
