import { getSavedAlbums, removeAlbum, saveAlbum } from "@/lib/storage";
import type { ITunesAlbumResult } from "@/lib/types";
import { createContext, useContext, useState, type ReactNode } from "react";

interface SavedAlbumsContextValue {
  savedAlbums: ITunesAlbumResult[];
  isSaved: (collectionId: number) => boolean;
  toggleSaved: (album: ITunesAlbumResult) => void;
}

const SavedAlbumsContext = createContext<SavedAlbumsContextValue | null>(null);

export function SavedAlbumsProvider({ children }: { children: ReactNode }) {
  const [savedAlbums, setSavedAlbums] = useState(getSavedAlbums);

  const isSaved = (collectionId: number) =>
    savedAlbums.some((album) => album.collectionId === collectionId);

  const toggleSaved = (album: ITunesAlbumResult) => {
    if (isSaved(album.collectionId)) {
      removeAlbum(album.collectionId);
    } else {
      saveAlbum(album);
    }
    setSavedAlbums(getSavedAlbums());
  };

  return (
    <SavedAlbumsContext.Provider value={{ savedAlbums, isSaved, toggleSaved }}>
      {children}
    </SavedAlbumsContext.Provider>
  );
}

export function useSavedAlbums() {
  const context = useContext(SavedAlbumsContext);
  if (!context) {
    throw new Error("useSavedAlbums must be used inside SavedAlbumsProvider");
  }
  return context;
}
