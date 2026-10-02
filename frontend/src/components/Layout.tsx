import { Outlet, ScrollRestoration } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CustomCursor from "./CustomCursor";
import CommandPalette from "./CommandPalette";
import { Toaster } from 'react-hot-toast';

export default function Layout() {
  return (
    <>
        <Toaster />
        <CustomCursor />
        <CommandPalette />
        <Navbar />
            <Outlet />
        <Footer />
        <ScrollRestoration />
    </>
  )
}
