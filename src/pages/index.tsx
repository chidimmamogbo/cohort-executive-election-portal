import React from "react";
import { Montserrat, Inter } from "next/font/google";
import VoteForm from "@/component/VoteForm";
import WinnerModal from "@/component/WinnerModal";
import { useElection } from "@/hooks/useElection";
import { MdRefresh } from "react-icons/md";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "700", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

export default function Home() {
  const { resetElection } = useElection();

  const handleMobileReset = () => {
    if (confirm("Are you sure you want to clear all data and start a new election round?")) {
      resetElection();
    }
  };

  return (
    <div
      className={`${montserrat.variable} ${inter.variable} font-sans w-full min-h-full flex flex-col items-center justify-center`}
    >
      <div className="w-full flex flex-col items-center gap-6 sm:gap-8 animate-fadeIn px-2 sm:px-4 py-2">
        
        {/* Brand Hero Heading Title Section */}
        <div className="text-center max-w-xl space-y-3">
          
          <h2 className="font-title text-2xl sm:text-4xl font-black text-blue-900 dark:text-blue-400 tracking-tight leading-tight uppercase transition-colors duration-200">
            AFRICANPLAN HEAD OF COHORT ELECTION PORTAL
          </h2>
          
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 font-medium px-4 leading-relaxed transition-colors duration-200">
            Secure, transparent voting system designed for head of cohort elections. 
            Select your registered name and vote your candidate. Winner will be declared when voting ends.
          </p>
        </div>

        {/* Mobile & Tablet Specific Quick-Action Reset Block (Hidden on Desktop) */}
        <div className="w-full max-w-xl px-1 lg:hidden">
          <button
            onClick={handleMobileReset}
            className="w-full flex items-center justify-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider py-3 rounded-xl shadow active:scale-[0.99] transition duration-150"
          >
            <MdRefresh className="text-base" /> Reset Active Election
          </button>
        </div>

        {/* Voting Input Module */}
        <VoteForm />

        {/* Declared Modal Winner Actions */}
        <div className="w-full max-w-xl flex justify-center pt-2">
          <WinnerModal />
        </div>

      </div>
    </div>
  );
}
