"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { 
  NavigationMenu, 
  NavigationMenuContent, 
  NavigationMenuItem, 
  NavigationMenuLink, 
  NavigationMenuList, 
  NavigationMenuTrigger, 
  navigationMenuTriggerStyle 
} from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"

// Define navigation structure
const navItems = [
  { title: "Home", href: "/" },
  { title: "Services", href: "/services", children: [{ title: "Web Design", href: "/services/web" }, { title: "SEO", href: "/services/seo" }] },
  { title: "About Us", href: "/about" },
  { title: "Work", href: "/work", children: [{ title: "Portfolio", href: "/work/portfolio" }, { title: "Cases", href: "/work/cases" }] },
  { title: "Blogs", href: "/blogs" },
  { title: "Contact", href: "/contact" },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur px-6 py-2">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Image src="/digital-lunch.webp" alt="Logo" width={60} height={60} className="rounded-lg"/>
         
        </Link>
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            {navItems.map((item) => (
              <NavigationMenuItem key={item.title}>
                {item.children ? (
                  <>
                    <NavigationMenuTrigger>{item.title}</NavigationMenuTrigger>
                    <NavigationMenuContent className="bg-gray-50">
                      <ul className="grid w-[400px] gap-1 md:grid-2 p-2">
                        {item.children.map((child) => (
                          <ListItem key={child.title} href={child.href} title={child.title} />
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </>
                ) : (
                  <Link href={item.href} legacyBehavior passHref>
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                      {item.title}
                    </NavigationMenuLink>
                  </Link>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
         <Button 
                className="w-full sm:w-auto px-8 h-12 text-base bg-linear-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-95"
              >
                Start With us
              </Button>
        </div>
    </header>
  )
}

// Simplified ListItem component for dropdowns
const ListItem = React.forwardRef<React.ElementRef<"a">, React.ComponentPropsWithoutRef<"a">>(({ className, title, ...props }, ref) => (
  <li>
    <NavigationMenuLink asChild>
      <a ref={ref} className="block select-none rounded-md p-2 text-sm leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground" {...props}>{title}</a>
    </NavigationMenuLink>
  </li>
))
ListItem.displayName = "ListItem"
