import { useSavedAlbums } from "@/context/SavedAlbumsContext";
import { formatPrice, largeArtwork, releaseYear } from "@/lib/format";
import type { RootStackParamList } from "@/navigation/types";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import {
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
} from "react-native";

type Props = NativeStackScreenProps<RootStackParamList, "AlbumDetail">;

export function AlbumDetailScreen({ route }: Props) {
  const { album } = route.params;
  const { isSaved, toggleSaved } = useSavedAlbums();
  const saved = isSaved(album.collectionId);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Image
        source={{ uri: largeArtwork(album.artworkUrl100) }}
        style={styles.cover}
      />
      <Text style={styles.title}>{album.collectionName}</Text>
      <Text style={styles.artist}>{album.artistName}</Text>

      <Text style={styles.info}>Tür: {album.primaryGenreName}</Text>
      <Text style={styles.info}>Çıkış yılı: {releaseYear(album.releaseDate)}</Text>
      <Text style={styles.info}>Parça sayısı: {album.trackCount ?? "-"}</Text>
      <Text style={styles.info}>
        Fiyat: {formatPrice(album.collectionPrice, album.currency)}
      </Text>

      <Pressable onPress={() => toggleSaved(album)} style={styles.button}>
        <Text style={styles.buttonText}>
          {saved ? "Kaydedilenlerden çıkar" : "Kaydet"}
        </Text>
      </Pressable>

      <Pressable onPress={() => Linking.openURL(album.collectionViewUrl)}>
        <Text style={styles.link}>Apple Music'te aç</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F131A",
  },
  content: {
    padding: 16,
    gap: 8,
  },
  cover: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 14,
    marginBottom: 8,
  },
  title: {
    color: "#F9FAFB",
    fontSize: 20,
    fontWeight: "700",
  },
  artist: {
    color: "#9CA3AF",
    fontSize: 15,
    marginBottom: 8,
  },
  info: {
    color: "#E5E7EB",
    fontSize: 14,
  },
  button: {
    backgroundColor: "#38BDF8",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 16,
  },
  buttonText: {
    color: "#0F131A",
    fontSize: 15,
    fontWeight: "700",
  },
  link: {
    color: "#38BDF8",
    fontSize: 14,
    textAlign: "center",
    paddingVertical: 12,
  },
});
