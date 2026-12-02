"use client";

import { useState } from "react";
import { Icon } from "./icons";

export function CopyLinkButton({ label = "Copy profile link" }: { label?: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
    }
  }

  return (
    <button type="button" onClick={handleCopy} className="btn-secondary btn-sm">
      <Icon name={copied ? "check" : "link"} className="h-3.5 w-3.5" />
      {copied ? "Copied" : label}
    </button>
  );
}
