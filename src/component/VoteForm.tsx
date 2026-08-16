import React, { useState } from "react";
import { useElection, PRE_REGISTERED_VOTERS } from "@/hooks/useElection";
import { MdCheckCircle, MdPerson, MdPersonAdd } from "react-icons/md"; 

export default function VoteForm() {
  const { castVote, isCasting, votedSet, isClosed, totalVotesCast } = useElection();
  const [selectedVoter, setSelectedVoter] = useState("");
  const [candidateInput, setCandidateInput] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");

    if (!selectedVoter) {
      setErrorMsg("Please select your name from the dropdown roster list.");
      return;
    }
    if (!candidateInput.trim()) {
      setErrorMsg("Please write in a candidate's name.");
      return;
    }

    try {
      await castVote({ voterName: selectedVoter, candidateName: candidateInput });
      setSelectedVoter("");
      setCandidateInput("");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong while submitting.";
      setErrorMsg(message);
    }
  };

  return (
    <div className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-gray-100 dark:border-slate-800 p-5 sm:p-8 transition-all duration-200">
      <div className="text-center mb-6">
        <h2 className="text-xl sm:text-2xl font-extrabold text-blue-900 dark:text-blue-400 mb-1">Cast Your Ballot</h2>
        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
          Ballots Tallied: <span className="font-bold text-blue-900 dark:text-blue-300 text-sm sm:text-base">{totalVotesCast}</span> / 20
        </p>
      </div>

      {isClosed ? (
        <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 rounded-xl p-6 text-center text-red-700 dark:text-red-400 font-semibold text-sm sm:text-base">
          🔒 Voting window has closed! All 20 ballots have been securely recorded.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {errorMsg && (
            <div className="p-3 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 rounded-lg text-xs sm:text-sm font-medium">
              ⚠️ {errorMsg}
            </div>
          )}

          <div>
            <label className="mb-1.5 text-xs sm:text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
              <MdPerson className="text-blue-900 dark:text-blue-400 text-base" /> Full Registered Name
            </label>
            <select
              value={selectedVoter}
              onChange={(e) => setSelectedVoter(e.target.value)}
              className="w-full text-sm border border-gray-300 dark:border-slate-700 rounded-xl p-3 bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-700 outline-none transition"
              required
            >
              <option value="">-- Choose Your Name --</option>
              {PRE_REGISTERED_VOTERS.map((voter) => {
                const hasVoted = votedSet.has(voter.toLowerCase());
                return (
                  <option
                    key={voter}
                    value={voter}
                    disabled={hasVoted}
                    className={hasVoted ? "text-gray-300 dark:text-gray-600 bg-gray-100 dark:bg-slate-900 line-through" : "text-gray-900 dark:text-gray-100"}
                  >
                    {voter} {hasVoted ? " (Already Voted ✓)" : ""}
                  </option>
                );
              })}
            </select>
          </div>

          <div>
            <label className="mb-1.5 text-xs sm:text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
              <MdPersonAdd className="text-blue-900 dark:text-blue-400 text-base" /> Vote Your Candidate (Write-In)
            </label>
            <input
              type="text"
              value={candidateInput}
              onChange={(e) => setCandidateInput(e.target.value)}
              placeholder="Type candidate's full name..."
              className="w-full text-sm border border-gray-300 dark:border-slate-700 rounded-xl p-3 bg-white dark:bg-slate-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-700 outline-none transition"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isCasting}
            className="w-full bg-blue-900 hover:bg-blue-800 dark:bg-blue-700 dark:hover:bg-blue-600 disabled:bg-gray-400 text-white py-3 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-[0.99] transition"
          >
            <MdCheckCircle className="text-lg text-green-400" />
            {isCasting ? "Registering Ballot..." : "Submit My Vote"}
          </button>
        </form>
      )}
    </div>
  );
}
