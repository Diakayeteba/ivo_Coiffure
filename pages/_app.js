import "@/styles/globals.css";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import Layout from "@/components/Layout";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jakarta",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-playfair",
  display: "swap",
});

export default function App({ Component, pageProps }) {
  return (
    <LanguageProvider>
      <div className={`${jakarta.variable} ${playfair.variable} font-sans`}>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </div>
    </LanguageProvider>
  );
}
