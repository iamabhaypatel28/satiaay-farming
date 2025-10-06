import "./globals.css";
import { ReduxProvider } from "@/redux/provider";
import { UserProvider } from "@/contexts/UserContext";

export const metadata = {
  title: "Satiaay Farming - India's Largest Mushroom Platform",
  description: "Complete mushroom farming guide with detailed information on cultivation, benefits, and business opportunities",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ReduxProvider>
          <UserProvider>
            {children}
          </UserProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
