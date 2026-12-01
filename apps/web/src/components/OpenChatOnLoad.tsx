"use client";

import { useEffect } from "react";

// Opens the floating chat widget (mounted in the layout) as soon as the page loads.
export function OpenChatOnLoad({ message }: { message: string }) {
  useEffect(() => {
    const t = setTimeout(() => {
      const el = document.createElement("span");
      el.dataset.openChat = message;
      document.body.appendChild(el);
      el.click();
      el.remove();
    }, 300);
    return () => clearTimeout(t);
  }, [message]);
  return null;
}
