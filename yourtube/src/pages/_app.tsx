import Header from "@/components/ui/Header";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Sidebar from "@/components/Sidebar";
import { Toaster } from "@/components/ui/sonner";
import { UserProvider } from "../lib/AuthContext";

export default function App({ Component, pageProps }: AppProps) {
  return ( 
   <UserProvider>
    <div className="min-h-screen bg-white text-black">
      <title>your-tube clone</title>
      <Header />
      <Toaster />
      <div className="flex">
        <Sidebar/>
        <Component {...pageProps} />;
      </div>
    </div>
    </UserProvider>
   
  );
}
