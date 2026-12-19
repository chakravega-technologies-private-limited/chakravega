import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

/**
 * Shared frame for every inner page: fixed navbar, main landmark and footer.
 * The top padding offsets the fixed navbar height.
 */
export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="main" className="pt-[68px] lg:pt-[80px]">
        {children}
      </main>
      <Footer />
    </>
  );
}
