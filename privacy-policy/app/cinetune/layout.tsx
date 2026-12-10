import type { Metadata } from "next";

const appIcon = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/cinetune_app_icon.png`;

export const metadata: Metadata = {
  title: "Privacy Policy | CineTune",
  description:
    "Learn how CineTune handles gallery access, OCR, image search, face grouping, maps, and media playback.",
  authors: [{ name: "Bhim Kumar Yadav" }],
  publisher: "Nitya App Studio",
  icons: {
    icon: appIcon,
    shortcut: appIcon,
    apple: appIcon,
  },
};

export default function CineTuneLayout({
  children,
}: LayoutProps<"/cinetune">) {
  return children;
}
