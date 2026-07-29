"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

export function BackButton() {
  const router = useRouter();
  const [canGoBack, setCanGoBack] = useState(false);

  useEffect(() => {
    // Check if there is history we can go back to
    if (window.history.length > 1) {
      setCanGoBack(true);
    }
  }, []);

  if (!canGoBack) {
    return (
      <Link href="/" className="legal-back">
        Torna al sito
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className="legal-back"
      style={{ background: "none", border: "none", padding: 0, font: "inherit", cursor: "pointer" }}
    >
      Torna al sito
    </button>
  );
}
