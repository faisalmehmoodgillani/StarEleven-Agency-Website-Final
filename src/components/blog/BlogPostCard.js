"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useCursorGlow } from "@/components/ui/useCursorGlow";
import CardGlowLayers from "@/components/ui/CardGlowLayers";

const EASE = [0.16, 1, 0.3, 1];

export default function BlogPostCard({ post, index }) {
  const { ref, onMouseMove } = useCursorGlow();

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: EASE }}
      style={{ "--mouse-x": "50%", "--mouse-y": "50%" }}
      className="group relative h-full overflow-hidden bg-gradient-to-b from-bg-surface to-[#141414]
        border border-white/5 rounded-lg p-lg transition-all duration-300 ease-brand
        hover:-translate-y-2 hover:border-lime/20 hover:shadow-2xl hover:shadow-black/40"
    >
      <CardGlowLayers />
      <div className="relative z-10 flex flex-col h-full">
        <span className="text-lime text-xs font-heading font-bold uppercase tracking-widest mb-sm">
          {post.category}
        </span>
        <h3 className="font-heading text-xl font-bold text-text-primary mb-xs leading-snug">
          {post.title}
        </h3>
        <p className="text-text-secondary text-sm leading-relaxed mb-md flex-1">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between text-text-muted text-xs mb-md">
          <span>{post.readTime}</span>
        </div>
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1 text-lime text-sm font-medium"
        >
          Read More
          <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-brand group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
}