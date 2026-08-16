import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export interface VoteRecord {
  voterName: string;
  candidateName: string;
  timestamp: number;
}

export interface ElectionState {
  votes: VoteRecord[];
  isClosed: boolean;
}


export const PRE_REGISTERED_VOTERS = [
  "Chidimma Okafor",
  "Kosisochukwu Umeh",
  "Austin Ibe",
  "Blessing Nnaji",
  "Emeka Ani",
  "Chinaza Edeh",
  "Somtochukwu Ozor",
  "Ifunanya Okeke",
  "Chibuike Asogwa",
  "Tochukwu Ugwu",
  "Ogechukwu Mba",
  "Chinedu Nwosu",
  "Amarachi Onyia",
  "Oluchi Madu",
  "Nwachukwu Illo",
  "Chiamaka Egwu",
  "Uchenna Onu",
  "Kelechi Agbo",
  "Chisom Ene",
  "Eberechukwu Eze"
];


const STATE_KEY = "african_plan_election_state_v1";

const INITIAL_STATE: ElectionState = {
  votes: [],
  isClosed: false,
};

export function useElection() {
  const queryClient = useQueryClient();

  
  const { data: state = INITIAL_STATE, refetch } = useQuery<ElectionState>({
    queryKey: [STATE_KEY],
    queryFn: () => {
      if (typeof window === "undefined") return INITIAL_STATE;
      const saved = localStorage.getItem(STATE_KEY);
      if (!saved) return INITIAL_STATE;
      
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_STATE;
      }
    },
    
  });

  const totalVotesCast = state.votes.length;
  const isVotingComplete = totalVotesCast >= 20;
  const votedSet = new Set<string>(state.votes.map(v => v.voterName.toLowerCase()));

  const castVoteMutation = useMutation({
    mutationFn: async (payload: { voterName: string; candidateName: string }) => {
      if (isVotingComplete) throw new Error("Voting capacity reached!");
      
      const normalizedCandidate = payload.candidateName
        .trim()
        .replace(/\s+/g, " ")
        .toLowerCase()
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

      if (!normalizedCandidate) throw new Error("Candidate name cannot be empty");

      const newVote: VoteRecord = {
        voterName: payload.voterName,
        candidateName: normalizedCandidate,
        timestamp: Date.now(),
      };

      const updatedVotes = [...state.votes, newVote];
      const nextState: ElectionState = {
        votes: updatedVotes,
        isClosed: updatedVotes.length >= 20,
      };

      localStorage.setItem(STATE_KEY, JSON.stringify(nextState));
      return nextState;
    },
    onSuccess: (nextState) => {
      queryClient.setQueryData([STATE_KEY], nextState);
    },
  });

  const resetElectionMutation = useMutation({
    mutationFn: async () => {
      if (typeof window !== "undefined") {
        localStorage.removeItem(STATE_KEY);
      }
      return INITIAL_STATE;
    },
    onSuccess: () => {
      queryClient.setQueryData([STATE_KEY], INITIAL_STATE);
      refetch(); // Forces the UI cache to update instantly
    },
  });

  const getResultsData = () => {
    const tally: Record<string, { count: number; timestamps: number[] }> = {};

    state.votes.forEach((v) => {
      if (!tally[v.candidateName]) {
        tally[v.candidateName] = { count: 0, timestamps: [] };
      }
      tally[v.candidateName].count++;
      tally[v.candidateName].timestamps.push(v.timestamp);
    });

    const candidateProfiles = Object.entries(tally).map(([name, data]) => ({
      name,
      votes: data.count,
      percentage: totalVotesCast > 0 ? ((data.count / totalVotesCast) * 100).toFixed(1) : "0.0",
      milestones: data.timestamps.sort((a, b) => a - b),
    }));

    const sortedProfiles = [...candidateProfiles].sort((a, b) => {
      if (b.votes !== a.votes) return b.votes - a.votes;
      const indexNeeded = a.votes - 1;
      const timeA = a.milestones[indexNeeded] || 0;
      const timeB = b.milestones[indexNeeded] || 0;
      return timeA - timeB;
    });

    return {
      sortedProfiles,
      headOfCohort: sortedProfiles[0] || null,
      assistantHead: sortedProfiles[1] || null,
    };
  };

  return {
    votes: state.votes,
    isClosed: state.isClosed || isVotingComplete,
    totalVotesCast,
    isVotingComplete,
    votedSet,
    castVote: castVoteMutation.mutateAsync,
    isCasting: castVoteMutation.isPending,
    resetElection: resetElectionMutation.mutate,
    results: getResultsData(),
  };
}
