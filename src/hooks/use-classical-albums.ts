import type { ITunesAPIResult, ITunesAlbumResult } from "@/lib/types";
import { useCallback, useEffect, useState } from "react";

const CLASSICAL_ALBUMS_URL =
  "https://itunes.apple.com/search?limit=25&term=classical&entity=album";

export function useClassicalAlbums() {
  const [albums, setAlbums] = useState<ITunesAlbumResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAlbums = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(CLASSICAL_ALBUMS_URL);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data: ITunesAPIResult = await response.json();
      setAlbums(data.results ?? []);
    } catch (err) {
      console.error("Veri çekme hatası:", err);
      setError("Albümler yüklenemedi. Bağlantını kontrol et.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAlbums();
  }, [fetchAlbums]);

  return { albums, loading, error, refetch: fetchAlbums };
}