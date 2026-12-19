import type { Metadata } from "next";
import { NotFoundPageClient } from "@/components/PageWrappers";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you are looking for might have been moved, renamed, or is temporarily unavailable.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return <NotFoundPageClient />;
}
