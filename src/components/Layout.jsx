import { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";


const Layout = ({ children }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-slate-100 min-h-screen">

      {/* Mobile Sidebar Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <div className="flex">

        {/* Desktop Sidebar */}
        <div className="hidden lg:block fixed left-0 top-0">
          <Sidebar />
        </div>

        {/* Mobile Sidebar */}
        <div
          className={`fixed top-0 left-0 z-50 transform transition-transform duration-300 lg:hidden ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="flex-1 lg:ml-72">

          <Navbar toggleSidebar={() => setOpen(true)} />

          <main className="p-6">
            {children}
          </main>

        </div>

      </div>

    </div>
  );
};

export default Layout;