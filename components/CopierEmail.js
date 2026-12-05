"use client";

import { useState } from "react";

export default function CopierEmail({ email, libelle, libelleCopie }) {
  const [copie, setCopie] = useState(false);

  async function copier() {
    try {
      await navigator.clipboard.writeText(email);
      setCopie(true);
      setTimeout(() => setCopie(false), 2500);
    } catch {
      // Presse-papiers indisponible : on ouvre la messagerie à la place.
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copier}
      className="rounded-full border-2 border-brume/40 px-5 py-2.5 font-bold text-brume transition-colors hover:border-brume"
    >
      <span aria-live="polite">{copie ? libelleCopie : libelle}</span>
    </button>
  );
}
