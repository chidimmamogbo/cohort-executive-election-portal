import React from 'react'
import Navbar from "./navbar";
import Footer from "./footer";
type LayoutProps = {
  children: React.ReactNode
}

const layout = ({children}: LayoutProps) => {
  return (
    <div className="bg-gray-50 dark:bg-slate-950 text-gray-900 dark:text-gray-100 min-h-screen flex flex-col justify-between antialiased transition-colors duration-200">
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6 sm:py-10 flex flex-col items-center justify-center">
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default layout