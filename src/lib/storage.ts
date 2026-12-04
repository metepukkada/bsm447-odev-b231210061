import type { ITunesAlbumResult } from "@/lib/types";
import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("album-rafi.db");

db.execSync(`
  CREATE TABLE IF NOT EXISTS saved_albums (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    collection_id INTEGER UNIQUE NOT NULL,
    data TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS recent_searches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    term TEXT UNIQUE NOT NULL
  );
`);

export function getSavedAlbums(): ITunesAlbumResult[] {
  const rows = db.getAllSync<{ data: string }>(
    "SELECT data FROM saved_albums ORDER BY id"
  );
  return rows.map((row) => JSON.parse(row.data));
}

export function saveAlbum(album: ITunesAlbumResult) {
  db.runSync(
    "INSERT OR IGNORE INTO saved_albums (collection_id, data) VALUES (?, ?)",
    album.collectionId,
    JSON.stringify(album)
  );
}

export function removeAlbum(collectionId: number) {
  db.runSync("DELETE FROM saved_albums WHERE collection_id = ?", collectionId);
}

export function getRecentSearches(): string[] {
  const rows = db.getAllSync<{ term: string }>(
    "SELECT term FROM recent_searches ORDER BY id DESC LIMIT 5"
  );
  return rows.map((row) => row.term);
}

export function addRecentSearch(term: string) {
  db.runSync("DELETE FROM recent_searches WHERE term = ?", term);
  db.runSync("INSERT INTO recent_searches (term) VALUES (?)", term);
  db.runSync(
    "DELETE FROM recent_searches WHERE id NOT IN (SELECT id FROM recent_searches ORDER BY id DESC LIMIT 5)"
  );
}
