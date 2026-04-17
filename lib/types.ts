export type CommentItem = {
    videoTitle: string;
    videoId: string;
    publishedAt: string;
    commentText: string;
    likeCount: number;
  };
  
  export type ClassifiedComment = CommentItem & {
    sentiment: "positive" | "neutral" | "negative";
    category: "praise" | "request" | "confusion" | "impact" | "criticism" | "question";
    themes: string[];
  };