import { Outlet } from "react-router-dom";
import Navbar from "../navigation/navbar.jsx";
import Footer from "../Footer";

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-sky-400">
      <div className="sticky top-0 z-50"> 
          <Navbar />
      </div>
      <main className="flex-grow flex flex-col h-full"> 
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}