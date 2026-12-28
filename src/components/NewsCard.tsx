"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import dayjs from "dayjs";
import Link from "next/link";

export default function NewsCard({ post, index }: any) {
  return (
    <motion.div
      className="relative flex flex-col bg-soft 
      border border-white/10 rounded-lg 
      transition-all duration-300 hover:-translate-y-2 group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
    >
      {/* Cover Image, full width, flush to border */}
      {post.coverImage && (
        <div className="overflow-hidden rounded-t-lg">
          <Image
            src={post.coverImage}
            alt={post.title}
            width={800}
            height={500}
            className="w-full h-48 object-cover"
          />
        </div>
      )}

      {/* Content Wrapper (adds padding) */}
      <div className="p-8">
        <h3 className="text-2xl font-bold text-ink">
          {post.title}
        </h3>

        <p className="text-sm text-gradient mt-1">
          {dayjs(post.publishedAt).format("D MMM YYYY")}
        </p>

        <p className="mt-3 text-muted line-clamp-3">
          {post.excerpt || "No summary available."}
        </p>

        <Link href={`/news/${post.slug.current}`}>
          <button
            className="mt-6 px-4 py-2 max-w-[200px] bg-nevara text-white font-medium 
            rounded-md transition-all duration-300 
            group-hover:scale-105"
          >
            Read More
          </button>
        </Link>
      </div>
    </motion.div>
  );
}
