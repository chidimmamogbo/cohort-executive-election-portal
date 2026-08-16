import React, { useState } from "react";
import { useElection } from "@/hooks/useElection";
import { MdEmojiEvents, MdClose, MdRefresh } from "react-icons/md";

export default function WinnerModal() {
  const { isVotingComplete, results, resetElection } = useElection();
  const [isOpen, setIsOpen] = useState(false);

  if (!isVotingComplete) {
    return (
      <button
        disabled
        className="w-full sm:w-auto bg-gray-300 dark:bg-slate-800 text-gray-500 dark:text-gray-400 px-6 py-3.5 rounded-xl font-bold text-sm shadow cursor-not-allowed transition"
      >
        View Winners (Locked until 20 votes)
      </button>
    );
  }

  const { headOfCohort, assistantHead, sortedProfiles } = results;

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base shadow-lg hover:shadow-xl active:scale-95 transition flex items-center justify-center gap-2 animate-bounce"
      >
        <MdEmojiEvents className="text-xl" /> View Declared Winners
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden transform scale-100 transition-all border border-gray-100 dark:border-slate-800">
            <div className="bg-blue-900 dark:bg-slate-950 text-white px-6 py-4 flex justify-between items-center border-b dark:border-slate-800">
              <h3 className="font-black text-base sm:text-lg flex items-center gap-2 tracking-wide">
                🏆 CONFIRMED COHORT LEADERS
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full hover:bg-blue-800 dark:hover:bg-slate-800 transition"
              >
                <MdClose className="text-xl text-gray-300 hover:text-white" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {headOfCohort ? (
                <div className="bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 rounded-xl p-4 text-center">
                  <span className="text-[10px] font-extrabold text-amber-800 dark:text-amber-400 uppercase tracking-widest bg-amber-100 dark:bg-amber-950 px-2 py-0.5 rounded-full inline-block mb-1">
                    Head of Cohort
                  </span>
                  <h4 className="text-2xl font-black text-amber-950 dark:text-amber-200 tracking-tight">{headOfCohort.name}</h4>
                  <p className="text-xs text-amber-800 dark:text-amber-400 mt-1 font-semibold">
                    Score: {headOfCohort.votes} votes ({headOfCohort.percentage}%)
                  </p>
                </div>
              ) : (
                <p className="text-center text-gray-400 text-xs">No entries logged.</p>
              )}

              {assistantHead ? (
                <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 rounded-xl p-4 text-center">
                  <span className="text-[10px] font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-widest bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded-full inline-block mb-1">
                    Assistant Head of Cohort
                  </span>
                  <h4 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">{assistantHead.name}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 font-semibold">
                    Score: {assistantHead.votes} votes ({assistantHead.percentage}%)
                  </p>
                </div>
              ) : (
                <p className="text-center text-gray-400 text-xs">No runner-up entries logged.</p>
              )}

              <div className="border-t border-gray-100 dark:border-slate-800 pt-4">
                <h5 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2.5">
                  Complete Ledger Breakdown
                </h5>
                <div className="max-h-36 overflow-y-auto space-y-1.5 pr-1 custom-scrollbar">
                  {sortedProfiles.map((profile, index) => (
                    <div
                      key={profile.name}
                      className="flex justify-between items-center text-xs px-3 py-2 bg-gray-50 dark:bg-slate-800 rounded-lg border border-gray-100 dark:border-slate-700 text-gray-700 dark:text-gray-200 font-medium"
                    >
                      <span className="truncate max-w-45 sm:max-w-none">
                        {index + 1}. {profile.name}
                      </span>
                      <span className="font-bold shrink-0">
                        {profile.votes} votes ({profile.percentage}%)
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  if (confirm("Are you sure you want to wipe local databases and spin up a new election round?")) {
                    resetElection();
                    setIsOpen(false);
                  }
                }}
                className="w-full bg-red-50 hover:bg-red-100 dark:bg-red-950/40 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/50 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition"
              >
                <MdRefresh className="text-base" /> Wipe Data & Start New Voting Round
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
