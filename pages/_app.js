import { Poppins, Roboto_Mono } from "next/font/google";
import "../styles/globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
});

export default function MyApp({ Component, pageProps }) {
  return (
    <main className={`${poppins.className} antialiased`}>
      <Component {...pageProps} />
    </main>
  );
}
