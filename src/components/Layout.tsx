import { ReactNode } from "react";
import Navigation from "./Navigation";
import Footer from "./Footer";
interface LayoutProps {
  children: ReactNode;
  showFooter?: boolean;
}
const Layout = ({
  children,
  showFooter = true
}: LayoutProps) => {
  return <div className="min-h-screen flex flex-col">
      {/* Noise texture overlay */}
      <div className="noise-overlay" aria-hidden="true" />
      
      <Navigation />
      
      <main className="flex-1 my-0">
        {children}
      </main>
      
      {showFooter && <Footer />}
    </div>;
};
export default Layout;