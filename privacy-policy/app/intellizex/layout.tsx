import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Intellizex",
  description:
    "Learn how Intellizex handles Java, Kotlin, and Go projects, Android permissions, and Google AdMob advertising.",
  authors: [{ name: "Bhim Kumar Yadav" }],
  publisher: "Nitya App Studio",
  icons: {
    icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/intellizex_app_icon.png`,
    shortcut: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/intellizex_app_icon.png`,
    apple: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/intellizex_app_icon.png`,
  },
};

export default function IntellizexLayout({
  children,
}: LayoutProps<"/intellizex">) {
  return children;
}
