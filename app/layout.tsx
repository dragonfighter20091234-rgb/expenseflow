import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "ExpenseFlow — Money, in a better rhythm", description: "A thoughtful personal finance dashboard for spending, saving, and planning." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
