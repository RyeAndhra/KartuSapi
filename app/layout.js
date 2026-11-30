import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata = {
  title: {
    default: "KartuSapi",
    template: "%s | KartuSapi",
  },
  description: "Identifikasi ternak dan catatan vaksinasi berbasis NFC.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body style={font.style} className={`${font.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}