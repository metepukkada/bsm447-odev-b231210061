import { AlbumCard } from "@/components/AlbumCard";
import { useSavedAlbums } from "@/context/SavedAlbumsContext";
import { FlatList, StyleSheet, View } from "react-native";

export function SavedAlbumsScreen() {
  const { savedAlbums } = useSavedAlbums();

  return (
    <View style={styles.container}>
      <FlatList
        data={savedAlbums}
        keyExtractor={(item) => String(item.collectionId)}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => <AlbumCard album={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F131A",
  },
  listContent: {
    padding: 14,
    gap: 10,
  },
});
