import { AlbumCard } from "@/components/AlbumCard";
import { useClassicalAlbums } from "@/hooks/use-classical-albums";
import type { ITunesAlbumResult } from "@/lib/types";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const { albums, loading, error, refetch } = useClassicalAlbums();
  const [isGrid, setIsGrid] = useState(false);

  const handleAlbumPress = (album: ITunesAlbumResult) => {
    if (Platform.OS === "web") {
      window.alert(
        `${album.collectionName} — ${album.artistName}\n${album.collectionViewUrl}`
      );
      return;
    }

    Alert.alert(
      album.collectionName,
      `${album.artistName}\n\n${album.collectionViewUrl}`,
      [
        { text: "Kapat", style: "cancel" },
        {
          text: "Linki Aç",
          onPress: () => Linking.openURL(album.collectionViewUrl),
        },
      ]
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#38BDF8" />
        <Text style={styles.statusText}>Klasik albümler yükleniyor...</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <Pressable style={styles.retryBtn} onPress={refetch}>
          <Text style={styles.retryText}>Tekrar Dene</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <View>
          <Text style={styles.headerTitle}>Albüm Rafı · Klasik</Text>
          <Text style={styles.subTitle}>{albums.length} albüm listelendi</Text>
        </View>
        <Pressable
          onPress={() => setIsGrid((prev) => !prev)}
          style={({ pressed }) => [
            styles.toggleBtn,
            pressed && styles.togglePressed,
          ]}
        >
          <Text style={styles.toggleText}>
            {isGrid ? "Liste Görünümü" : "Izgara (2 Sütun)"}
          </Text>
        </Pressable>
      </View>

      <FlatList
        key={isGrid ? "grid-2" : "list-1"}
        data={albums}
        numColumns={isGrid ? 2 : 1}
        keyExtractor={(item) => String(item.collectionId)}
        columnWrapperStyle={isGrid ? styles.gridRow : undefined}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <AlbumCard album={item} isGrid={isGrid} onPress={handleAlbumPress} />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F131A",
  },
  center: {
    flex: 1,
    backgroundColor: "#0F131A",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    gap: 12,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#1E2533",
  },
  headerTitle: {
    color: "#F9FAFB",
    fontSize: 18,
    fontWeight: "700",
  },
  subTitle: {
    color: "#9CA3AF",
    fontSize: 12,
    marginTop: 2,
  },
  toggleBtn: {
    backgroundColor: "#1D283A",
    borderWidth: 1,
    borderColor: "#38BDF8",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  togglePressed: {
    opacity: 0.75,
  },
  toggleText: {
    color: "#38BDF8",
    fontSize: 12,
    fontWeight: "600",
  },
  listContent: {
    padding: 14,
    gap: 10,
    paddingBottom: 28,
  },
  gridRow: {
    gap: 10,
  },
  statusText: {
    color: "#9CA3AF",
    fontSize: 14,
  },
  errorText: {
    color: "#F87171",
    fontSize: 14,
    textAlign: "center",
  },
  retryBtn: {
    backgroundColor: "#38BDF8",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryText: {
    color: "#0F131A",
    fontWeight: "700",
  },
});
