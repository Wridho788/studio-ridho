"use client";

import Link, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { track } from "@vercel/analytics";

export type ConversionEvent =
  | "hero_primary_cta_click"
  | "hero_portfolio_click"
  | "service_detail_click"
  | "project_card_click"
  | "concept_preview_click"
  | "whatsapp_click"
  | "email_click";

type TrackedLinkProps = Omit<LinkProps, "href"> &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps | "href"> & {
    href: string;
    event: ConversionEvent;
    location: string;
    item?: string;
  };

export default function TrackedLink({ event, location, item, onClick, ...props }: TrackedLinkProps) {
  function handleClick(eventObject: MouseEvent<HTMLAnchorElement>) {
    if (process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "true") {
      track(event, item ? { location, item } : { location });
    }
    onClick?.(eventObject);
  }

  return <Link {...props} onClick={handleClick} />;
}
