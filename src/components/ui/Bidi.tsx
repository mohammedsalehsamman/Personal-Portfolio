import { Fragment } from "react";
import type { Locale } from "@/content/types";

/** A run of Latin text inside Arabic: starts at a letter or digit (or ".NET") and holds no Arabic letter. It stops before ": 42", which belongs to the sentence. */
const LATIN_RUN = /([.@]?[A-Za-z0-9](?:(?:(?!: \d)[^\u0600-\u06FF\n«»()؛])*[A-Za-z0-9%+#_])?)/g;

/**
 * Arabic copy is full of Latin names. Inside right-to-left text "911 GT3 RS" or ".NET 10" gets its
 * digits and dots moved around, so every Latin run is isolated as its own left-to-right piece.
 */
export function Bidi({ text, lang }: { text: string; lang: Locale }) {
  if (lang !== "ar") return text;
  return text.split(LATIN_RUN).map((part, i) =>
    i % 2 === 1 && /[A-Za-z]/.test(part) ? (
      <bdi key={i} dir="ltr">
        {part}
      </bdi>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
