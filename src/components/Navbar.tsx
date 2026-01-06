import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <header className="w-full bg-black px-10 py-4">
      <nav className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Left Logo */}
        <h1 className="text-white font-bold text-lg">
          AI ONE
        </h1>

        {/* Right Menu (same buttons as your first code) */}
        <div className="flex items-center gap-8 text-slate-300 text-sm font-medium">

          <Link href="/" className="hover:text-white transition">
            Home
          </Link>

          <Link href="/Login" className="hover:text-white transition">
            Login
          </Link>

          <Link href="/Register" className="hover:text-white transition">
            Register
          </Link>

          <Link href="/Forgot-password" className="hover:text-white transition">
            Forgot-password
          </Link>

          <Link href="/documentation" className="hover:text-white transition">
            Documentation
          </Link>

        </div>
      </nav>
    </header>
  );
};

export default Navbar;