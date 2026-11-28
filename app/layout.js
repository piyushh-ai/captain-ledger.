import "./globals.css";
import { LedgerProvider } from "../components/LedgerProvider";
import BottomNav from "../components/BottomNav";

export const metadata = {
  title: "Captain Ledger",
  description: "A simple daily ledger for Rapido and Uber captains."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <LedgerProvider>
          <main className="shell">{children}</main>
          <BottomNav />
        </LedgerProvider>
      </body>
    </html>
  );
}
