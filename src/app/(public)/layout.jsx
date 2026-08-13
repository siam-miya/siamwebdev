import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';


export const metadata = {
  title: "Siamwebdev portfolio",
  icons: {
    icon: "/favicon.png",
  },
};

export default function PublicLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}