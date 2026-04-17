"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import sampleComments from "../data/sample-comments.json";
import { CommentItem } from "../lib/types";

type CommentsContextType = {
  comments: CommentItem[];
  sourceLabel: string;
  setComments: (comments: CommentItem[], sourceLabel?: string) => void;
  loadSampleComments: () => void;
};

const CommentsContext = createContext<CommentsContextType | undefined>(undefined);

export function CommentsProvider({ children }: { children: ReactNode }) {
  const [comments, setCommentsState] = useState<CommentItem[]>(sampleComments);
  const [sourceLabel, setSourceLabel] = useState("Sample dataset");

  const setComments = (newComments: CommentItem[], newSourceLabel = "Custom dataset") => {
    setCommentsState(newComments);
    setSourceLabel(newSourceLabel);
  };

  const loadSampleComments = () => {
    setCommentsState(sampleComments);
    setSourceLabel("Sample dataset");
  };

  return (
    <CommentsContext.Provider
      value={{
        comments,
        sourceLabel,
        setComments,
        loadSampleComments,
      }}
    >
      {children}
    </CommentsContext.Provider>
  );
}

export function useComments() {
  const context = useContext(CommentsContext);

  if (!context) {
    throw new Error("useComments must be used within a CommentsProvider");
  }

  return context;
}