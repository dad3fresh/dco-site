"use client";

import { useState } from "react";
import { PACKAGES, SPECS, type PackageId } from "@/lib/pricing";

/** The PDF, straight away. The email ask comes after, and is optional. */
export default function SpecDownload({ id }: { id: PackageId }) {
  const [taken, setTaken] = useState(false);
  return (
    <div className="spec-download">
      <a
        href={`/specs/${SPECS[id].file}`}
        download
        onClick={() => setTaken(true)}
        className="btn package-cta"
      >
        Download the spec sheet
        <span className="visually-hidden"> for {PACKAGES[id].name} (PDF)</span>
      </a>
      <p role="status" className="spec-after">
        {taken ? (
          <>
            It&rsquo;s downloading. Questions? <a href={`#start-${id}`}>Ask or book a call</a>
          </>
        ) : (
          "PDF, no email needed"
        )}
      </p>
    </div>
  );
}
