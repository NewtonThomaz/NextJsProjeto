import { Nav } from "@/app/components/nav";
import "./globals.css";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased`} >
        <Nav />
        
        {children}
      </body>
    </html>
  );
}
