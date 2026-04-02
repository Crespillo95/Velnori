"use client";

import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

import { useLocale } from "@/components/i18n/locale-provider";

type LocalizedLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, "href"> & {
  href: string;
};

export function LocalizedLink({ href, ...props }: LocalizedLinkProps) {
  const { localizeHref } = useLocale();

  return <Link href={localizeHref(href)} {...props} />;
}
