import type { Metadata } from "next";
import LocaleLayout, { metadata as studioMetadata } from "@/app/[locale]/layout";

export const metadata: Metadata = {
  ...studioMetadata,
  verification: { google: "E_h6eoc3K6qPGbCU56onVkMTbJ2bcIc-a3-KgWD54xU" }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <LocaleLayout params={{ locale: "tr" }}>{children}</LocaleLayout>;
}
