"use client";

import { useState } from "react";
import { FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { FiLink } from "react-icons/fi";

export function Share({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const url = () => window.location.href;
  const btn =
    "grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-fg hover:text-fg";
  return (
    <div>
      <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
        Share this post
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className={btn}
          aria-label="Copy link"
          onClick={() => {
            navigator.clipboard?.writeText(url());
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          }}
        >
          <FiLink />
        </button>
        <button
          type="button"
          className={btn}
          aria-label="Share on X"
          onClick={() =>
            window.open(
              `https://x.com/intent/post?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url())}`,
              "_blank",
              "noopener"
            )
          }
        >
          <FaXTwitter />
        </button>
        <button
          type="button"
          className={btn}
          aria-label="Share on LinkedIn"
          onClick={() =>
            window.open(
              `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url())}`,
              "_blank",
              "noopener"
            )
          }
        >
          <FaLinkedinIn />
        </button>
        <span
          className={`text-xs text-muted transition-opacity ${copied ? "opacity-100" : "opacity-0"}`}
        >
          Copied
        </span>
      </div>
    </div>
  );
}