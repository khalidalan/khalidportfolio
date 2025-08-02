"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  {
    name: "home",
    path: "/",
  },
  {
    name: "services",
    path: "/services",
  },
  {
    name: "resume",
    path: "/resume",
  },
  {
    name: "work",
    path: "/work",
  },
  {
    name: "contact",
    path: "/contact",
  },
];
function Nav() {
    const pathname = usePathname();
    
  return (
    <nav className="flex items-center gap-8">
      {" "}
      {links.map((link, index) => {
        return (
          <Link
            key={index}
            href={link.path}
            className={`capitalize font-medium hover:text-purple-400 transition-all ${
              pathname === link.path && "text-purple-400 border-b-2 border-purple-400"
            }`}
          >
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
}

export default Nav;
