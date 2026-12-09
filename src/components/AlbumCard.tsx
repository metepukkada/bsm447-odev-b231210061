import { colors } from "@/constants/colors";
import type { ITunesAlbumResult } from "@/lib/types";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

interface AlbumCardProps {
  album: ITunesAlbumResult;
  onPress?: (album: ITunesAlbumResult) => void;
}

export function AlbumCard({ album, onPress }: AlbumCardProps) {
  return (
    <Pressable
      onPress={() => onPress?.(album)}
      disabled={!onPress}
      style={styles.card}
    >
      <Image source={{ uri: album.artworkUrl100 }} style={styles.cover} />
      <View style={styles.info}>
        <Text style={styles.title}>{album.collectionName}</Text>
        <Text style={styles.artist}>{album.artistName}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 10,
    gap: 12,
  },
  cover: {
    width: 64,
    height: 64,
    borderRadius: 8,
  },
  info: {
    flex: 1,
    gap: 3,
  },
  title: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "600",
  },
  artist: {
    color: colors.textMuted,
    fontSize: 12,
  },
});
