import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact the Campaign Team",
  description: "Contact The African 24 team about sponsorship, volunteering, media enquiries, partnerships or the 24-hour record attempt.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact The African 24",
    description: "Speak to the campaign team about sponsorship, volunteering, partnerships and media enquiries.",
    url: "/contact",
  },
};

export default function ContactLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
