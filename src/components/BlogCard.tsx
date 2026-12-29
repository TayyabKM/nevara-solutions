"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import dayjs from "dayjs";
import Link from "next/link";

export default function BlogCard({ post, index }: any) {
  const imageUrl = post?.coverImage;

  return (
    <motion.div
      className="relative flex flex-col bg-soft 
      border border-white/10 rounded-lg 
      transition-all duration-300 hover:-translate-y-2 group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
    >
      {/* Full-width image */}
      {imageUrl ? (
        <div className="overflow-hidden rounded-t-lg">
          <Image
            src={imageUrl}
            alt={post.title}
            width={800}
            height={500}
            className="w-full h-48 object-cover"
          />
        </div>
      ) : (
        <div className="overflow-hidden rounded-t-lg bg-soft 
        flex items-center justify-center h-48">
          <span className="text-muted text-sm">No Image</span>
        </div>
      )}

      {/* Content section */}
      <div className="p-8">
        <h3 className="text-2xl font-bold text-ink">
          {post.title}
        </h3>

        <p className="text-sm text-gradient mt-1">
          {post.publishedAt
            ? dayjs(post.publishedAt).format("D MMM YYYY")
            : "No date"}
        </p>

        <p className="mt-3 text-muted line-clamp-3">
          {post.excerpt || "No summary available."}
        </p>

        <Link href={`/blog/${post.slug?.current ?? ""}`}>
          <button
            className="mt-6 px-4 py-2 max-w-[200px] bg-nevara text-white font-medium rounded-md 
            transition-all duration-300 
            group-hover:scale-105"
          >
            Read More
          </button>
        </Link>
      </div>
    </motion.div>
  );
}
