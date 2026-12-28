"use client";

import { useRef, type ReactNode } from "react";

import {
  EXTERNAL_LINKS,
  RESUME_DOWNLOAD_URL,
} from "@/constants/external-links";

type ResumeLinkProps = {
  label: string;
  className: string;
  children: ReactNode;
};

export default function ResumeLink({
  label,
  className,
  children,
}: ResumeLinkProps) {
  const downloadFrame = useRef<HTMLIFrameElement>(null);

  function handleDownload() {
    if (downloadFrame.current) {
      downloadFrame.current.src = RESUME_DOWNLOAD_URL;
    }
  }

  return (
    <>
      <a
        href={EXTERNAL_LINKS.resume}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className={className}
        onClick={handleDownload}
      >
        {children}
      </a>

      <iframe ref={downloadFrame} title={label} hidden />
    </>
  );
}
