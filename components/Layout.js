import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <main className="flex-1 scroll-mt-14 sm:scroll-mt-16">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
