import type { ITunesAPIResult, ITunesAlbumResult } from "@/lib/types";
import { useCallback, useEffect, useState } from "react";

const CLASSICAL_ALBUMS_URL =
  "https://itunes.apple.com/search?limit=25&term=classical&entity=album";

export function useClassicalAlbums() {
  const [albums, setAlbums] = useState<ITunesAlbumResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadAlbums = useCallback(() => {
    setLoading(true);
    setError(false);
    fetch(CLASSICAL_ALBUMS_URL)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((data: ITunesAPIResult) => setAlbums(data.results ?? []))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadAlbums();
  }, [loadAlbums]);

  return { albums, loading, error, reload: loadAlbums };
}
