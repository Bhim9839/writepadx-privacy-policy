import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | DWG CadView",
  description:
    "Learn how DWG CadView handles CAD and 3D files, Android storage access, and battery optimization settings.",
  authors: [{ name: "Bhim Kumar Yadav" }],
  publisher: "Nitya App Studio",
  icons: {
    icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/dwg_cadview_app_icon.png`,
    shortcut: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/dwg_cadview_app_icon.png`,
    apple: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/dwg_cadview_app_icon.png`,
  },
};

export default function DwgCadViewLayout({
  children,
}: LayoutProps<"/dwg-cadview">) {
  return children;
}
