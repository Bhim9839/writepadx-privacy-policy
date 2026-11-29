import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Intellix",
  description:
    "Learn how Intellix handles code files, Android permissions, connected tools, and advertising.",
  authors: [{ name: "Bhim Kumar Yadav" }],
  publisher: "Nitya App Studio",
  icons: {
    icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/intellix_app_icon.png`,
    shortcut: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/intellix_app_icon.png`,
    apple: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/intellix_app_icon.png`,
  },
};

export default function IntellixLayout({
  children,
}: LayoutProps<"/intellix">) {
  return children;
}
