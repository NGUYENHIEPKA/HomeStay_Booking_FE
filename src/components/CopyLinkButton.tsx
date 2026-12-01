"use client";

import { useState } from "react";

export default function CopyLinkButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button
      onClick={handleCopy}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 32,
        height: 32,
        borderRadius: 4,
        background: copied ? "#4CAF50" : "#eee",
        color: copied ? "#fff" : "#333",
        fontSize: 16,
        border: "none",
        cursor: "pointer",
        transition: "background 0.2s",
      }}
      title={copied ? "Đã copy!" : "Copy link"}
    >
      <i className={copied ? "fas fa-check" : "fas fa-link"}></i>
    </button>
  );
}
