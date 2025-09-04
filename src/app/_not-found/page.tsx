import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Metadata } from "next";
import type { ButtonProps } from "@/components/ui/Button";

// Dynamically import Button to disable SSR
const Button = dynamic(
  () => import("@/components/ui/Button").then((mod) => mod.Button),
  {
    ssr: false,
  }
);

export const metadata: Metadata = {
  title: "Page Not Found - Global Finder",
  description:
    "The page you are looking for does not exist. Return to the search page to find countries, news, and more.",
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-indigo-900 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md mx-auto px-4"
      >
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          404 - Page Not Found
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
          Oops! The page you&apos;re looking for doesn&apos;t exist. Let&apos;s
          get you back to exploring.
        </p>
        <Link href="/search">
          <Button className="flex items-center mx-auto">
            <ArrowLeft className="mr-2" size={16} />
            Back to Search
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
