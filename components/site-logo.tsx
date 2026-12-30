"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { site } from "@/content"

export function SiteLogo() {
  const isHome = usePathname() === "/"

  return (
    <Link
      href="/"
      className={`rounded text-base font-bold tracking-tight md:text-lg ${isHome ? "text-brand" : ""}`}
    >
      {site.name}
    </Link>
  )
}
