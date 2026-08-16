import React, { useState } from "react";
import { MdHowToVote, MdMenu, MdClose, MdRefresh, MdDarkMode, MdWbSunny } from "react-icons/md";
import { useElection } from "@/hooks/useElection";
import { useTheme } from "@/hooks/useTheme";


interface NavigationLink {
  label: string;
  href: string;
}

// 2. Centralized Navigation Item Store (Add new items here)
const NAV_ITEMS: NavigationLink[] = [
  { label: "Cohort Voting Portal", href: "#" },
  // { label: "Results Analytics", href: "#results" }, 👈 Example on how to add more items later
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { resetElection } = useElection();
  const { theme, toggleTheme } = useTheme();

  const handleResetClick = () => {
    if (confirm("Are you sure you want to clear all data and start a new election round?")) {
      resetElection();
      setIsOpen(false);
    }
  };

  return (
    <header className="bg-blue-900 dark:bg-slate-900 text-white shadow-lg relative w-full z-50 transition-colors duration-200 border-b border-blue-800/50 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        
        {/* Logo Title Brand */}
        <div className="flex items-center gap-2 sm:gap-3">
          <MdHowToVote className="text-2xl sm:text-3xl text-green-400" />
          <h1 className="text-base sm:text-xl font-black tracking-wider wrap-break-word max-w-42.5 sm:max-w-none font-title uppercase">
            AFRICAN PLAN FOUNDATION
          </h1>
        </div>

        {/* Desktop Nav Items (Hidden on Mobile/Tablet) */}
        <nav className="hidden lg:flex items-center gap-6">
          <ul className="flex gap-6 text-sm font-semibold tracking-wide">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a 
                  href={item.href} 
                  className="hover:text-green-400 transition-colors duration-150 py-1 border-b-2 border-transparent hover:border-green-400"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 border-l border-blue-800/60 dark:border-slate-800 pl-6">
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="p-2.5 rounded-lg bg-blue-800 hover:bg-blue-700 dark:bg-slate-800 dark:hover:bg-slate-700 text-yellow-300 transition active:scale-95 shadow"
            >
              {theme === "light" ? <MdDarkMode className="text-lg" /> : <MdWbSunny className="text-lg" />}
            </button>
            <button
              onClick={handleResetClick}
              className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg shadow transition duration-200 active:scale-95"
            >
              <MdRefresh className="text-base" /> Reset Voting
            </button>
          </div>
        </nav>

        {/* Mobile/Tablet Header */}
        <div className="flex items-center gap-1 lg:hidden">
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="p-2 rounded-md bg-blue-800 dark:bg-slate-800 text-yellow-300 transition"
          >
            {theme === "light" ? <MdDarkMode className="text-xl" /> : <MdWbSunny className="text-xl" />}
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-md hover:bg-blue-800 transition focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? <MdClose className="size-6 sm:size-7 text-green-400" /> : <MdMenu className="size-6 sm:size-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu List */}
      <div
        className={`absolute top-full left-0 w-full bg-blue-900 dark:bg-slate-900 border-t border-blue-800 dark:border-slate-800 shadow-xl transition-all duration-300 ease-in-out lg:hidden ${
          isOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-2 invisible pointer-events-none"
        }`}
      >
        <ul className="flex flex-col py-2 px-4">
          <li className="text-gray-400 dark:text-gray-500 text-xs font-bold uppercase tracking-widest px-2 py-3 border-b border-blue-800/40 dark:border-slate-800/50">
            Menu Navigation
          </li>
          {/* Dynamic Mobile Mapping of Navigation Items */}
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                onClick={() => setIsOpen(false)} // Closes mobile menu instantly on click
                className="block px-2 py-3.5 text-sm font-semibold hover:bg-blue-800 dark:hover:bg-slate-800 rounded-lg transition"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
