"use client";

import { useState } from "react";
import { copyToClipboard } from "@/lib/clipboard";
import { Button } from "./Button";

interface CopyButtonProps {
  text: string;
  label?: string;
  className?: string;
}

const CheckIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const ClipboardIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 2h6a2 2 0 012 2v2h-2V4H11v2H9V4a2 2 0 012-2z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 6h10a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V8a2 2 0 012-2z" />
  </svg>
);

export function CopyButton({ text, label = "Copiar", className = "" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <div className="relative inline-block">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={handleCopy}
        className={`shrink-0 transition-colors duration-200 hover:text-emerald-600 dark:hover:text-emerald-400 ${className} ${
          copied ? "text-emerald-600 dark:text-emerald-400" : ""
        }`}
        aria-label={label}
        aria-live="polite"
      >
        {copied ? (
          <>
            <CheckIcon />
            Copiado
          </>
        ) : (
          <ClipboardIcon />
        )}
      </Button>
      {copied && (
        <span className="absolute -top-6 left-1/2 -translate-x-1/2 rounded bg-slate-800 px-2 py-1 text-xs text-white shadow-sm dark:bg-slate-700">
          Copiado!
        </span>
      )}
    </div>
  );
}
