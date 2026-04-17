export function extractYouTubeVideoId(url: string): string | null {
    try {
      const parsedUrl = new URL(url);
  
      if (parsedUrl.hostname.includes("youtube.com")) {
        const videoId = parsedUrl.searchParams.get("v");
        return videoId || null;
      }
  
      if (parsedUrl.hostname.includes("youtu.be")) {
        const pathParts = parsedUrl.pathname.split("/").filter(Boolean);
        return pathParts[0] || null;
      }
  
      return null;
    } catch {
      return null;
    }
  }