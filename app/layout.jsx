import "./globals.css";
import { Sora, Playfair_Display } from "next/font/google";
import { Providers } from "./providers";

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"]
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display"
});

export const metadata = {
  title: "LaunchSignal | App Success Forecast",
  description: "Predict the success of new applications with data-driven signals."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${sora.className} ${playfair.variable}`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
