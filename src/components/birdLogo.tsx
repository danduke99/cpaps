"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { siteConfig } from "../lib/site-data";

export function BirdLogo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Go to homepage">
      <motion.div
        className="h-10 w-10 origin-center"
        whileHover={{
          rotate: [-4, 6, -6, 5, -3, 0],
          scale: [1, 1.08, 0.98, 1.06, 1],
          skewY: [0, -4, 4, -3, 0],
        }}
        transition={{
          duration: 0.55,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
        }}
      >
        <Image
          src="/images/birdcpaps.png"
          alt={siteConfig.name}
          width={40}
          height={40}
          className="h-10 w-10 object-contain"
          priority
        />
      </motion.div>
    </Link>
  );
}