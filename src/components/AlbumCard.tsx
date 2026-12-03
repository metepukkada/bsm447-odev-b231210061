import type { ITunesAlbumResult } from "@/lib/types";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

interface AlbumCardProps {
  album: ITunesAlbumResult;
  isGrid: boolean;
  onPress: (album: ITunesAlbumResult) => void;
}

export function AlbumCard({ album, isGrid, onPress }: AlbumCardProps) {
  const releaseYear = album.releaseDate
    ? new Date(album.releaseDate).getFullYear()
    : "—";

  return (
    <Pressable
      onPress={() => onPress(album)}
      style={({ pressed }) => [
        styles.card,
        isGrid ? styles.cardGrid : styles.cardList,
        pressed && styles.cardPressed,
      ]}
    >
      <Image
        source={{ uri: album.artworkUrl100 }}
        style={[styles.cover, isGrid ? styles.coverGrid : styles.coverList]}
        resizeMode="cover"
      />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={isGrid ? 2 : 1}>
          {album.collectionName}
        </Text>
        <Text style={styles.artist} numberOfLines={1}>
          {album.artistName}
        </Text>
        <View style={styles.metaRow}>
          <Text style={styles.badge}>{album.primaryGenreName}</Text>
          <Text style={styles.year}>{releaseYear}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#181C24",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#262D3D",
    overflow: "hidden",
  },
  cardList: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    gap: 12,
  },
  cardGrid: {
    flex: 1,
    flexDirection: "column",
    padding: 8,
    gap: 8,
  },
  cardPressed: {
    opacity: 0.78,
    transform: [{ scale: 0.99 }],
  },
  cover: {
    borderRadius: 8,
    backgroundColor: "#252B38",
  },
  coverList: {
    width: 64,
    height: 64,
  },
  coverGrid: {
    width: "100%",
    aspectRatio: 1,
  },
  info: {
    flex: 1,
    justifyContent: "center",
    gap: 3,
  },
  title: {
    color: "#F3F4F6",
    fontSize: 14,
    fontWeight: "600",
  },
  artist: {
    color: "#9CA3AF",
    fontSize: 12,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 4,
    gap: 6,
  },
  badge: {
    color: "#38BDF8",
    fontSize: 11,
    fontWeight: "500",
  },
  year: {
    color: "#6B7280",
    fontSize: 11,
  },
});