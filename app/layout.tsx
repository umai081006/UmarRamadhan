import './globals.css';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'Umar Ramadhan Web',
  description: 'Web Studio by Umar Ramadhan',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-background font-sans">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
