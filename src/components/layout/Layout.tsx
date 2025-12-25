import { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import StickyCTA from './StickyCTA';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-[104px] lg:pt-[120px]">
        {children}
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
};

export default Layout;
