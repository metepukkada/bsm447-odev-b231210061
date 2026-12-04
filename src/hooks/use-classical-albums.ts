import type { ITunesAPIResult, ITunesAlbumResult } from "@/lib/types";
import { useEffect, useState } from "react";

const CLASSICAL_ALBUMS_URL =
  "https://itunes.apple.com/search?limit=25&term=classical&entity=album";

export function useClassicalAlbums() {
  const [albums, setAlbums] = useState<ITunesAlbumResult[]>([]);

  useEffect(() => {
    fetch(CLASSICAL_ALBUMS_URL)
      .then((response) => response.json())
      .then((data: ITunesAPIResult) => setAlbums(data.results ?? []))
      .catch((err) => console.error(err));
  }, []);

  return albums;
}
