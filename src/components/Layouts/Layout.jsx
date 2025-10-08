import { Outlet } from "react-router";
import Navbar from "../navigation/Navbar";
import Footer from "../Footer";

export default function Layout() {
  return (
    <>
      <div className="min-h-screen bg-sky-400 ">
        <Navbar />
        <main className="pt-16 ">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  )
}