import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

// 1. IMPORT YOUR NAVBAR HERE
// Note: Adjust the path if your component is named something else like "Header"
import Navbar from "../components/Navbar"; 

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "PrepAI - Interview Platform",
  description: "AI-powered interview preparation",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        
        {/* 2. PLACE IT ABOVE CHILDREN */}
        <Navbar /> 
        
        {children}
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}