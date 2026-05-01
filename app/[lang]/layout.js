import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "../globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ThemeProvider } from "../components/theme-provider";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "BuildPro Construction – Expert Quality Design",
  description: "BuildPro delivers commercial, residential, and industrial construction projects. Engineered for the future with premium materials.",
};

import { getDictionary } from "../../lib/dictionary";

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <html lang={lang} suppressHydrationWarning>
      <body className={`${jakarta.variable} ${inter.variable} min-h-screen bg-background text-foreground flex flex-col`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar dict={dict} lang={lang} />
          <main className="flex-1 shrink-0">{children}</main>
          <Footer dict={dict} lang={lang} />
        </ThemeProvider>
      </body>
    </html>
  );
}
