import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BAC Compressors | Industrial Air Compressor Manufacturer India',
  description: 'Industrial Air Compressor Manufacturer based in Coimbatore, India. High-quality reciprocating and screw compressors for SMEs.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-accent selection:text-white">
        {children}
      </body>
    </html>
  );
}