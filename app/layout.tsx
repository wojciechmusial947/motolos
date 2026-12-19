import type { Metadata } from "next";
import "@fontsource/anton";
import "@fontsource-variable/manrope";
import "./globals.css";
import { MotoLos } from "./motolos";

export const metadata: Metadata = {
  title: "MotoLos – Wylosuj cel podróży motocyklowej",
  description: "Nie wiesz, gdzie pojechać motocyklem? Wylosuj miejsce i zaplanuj wokół niego swoją podróż.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body>
        <MotoLos>{children}</MotoLos>
      </body>
    </html>
  );
}
