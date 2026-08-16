import React from "react";

export default function Footer() {
  return (
    <footer className="bg-blue-950 dark:bg-slate-900 text-gray-400 text-center py-4 px-4 text-[10px] sm:text-xs font-medium tracking-wider border-t border-blue-900 dark:border-slate-800 w-full transition-colors duration-200">
      © {new Date().getFullYear()} African Plan Foundation. All Rights Reserved.
    </footer>
  );
}
