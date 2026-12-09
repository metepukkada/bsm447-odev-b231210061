import { AlbumCard } from "@/components/AlbumCard";
import { colors } from "@/constants/colors";
import { useSavedAlbums } from "@/context/SavedAlbumsContext";
import type { ITunesAlbumResult } from "@/lib/types";
import type { RootStackParamList } from "@/navigation/types";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { FlatList, StyleSheet, Text, View } from "react-native";

export function SavedAlbumsScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { savedAlbums } = useSavedAlbums();

  const openDetail = (album: ITunesAlbumResult) => {
    navigation.navigate("AlbumDetail", { album });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={savedAlbums}
        keyExtractor={(item) => String(item.collectionId)}
        contentContainerStyle={[
          styles.listContent,
          savedAlbums.length === 0 && styles.emptyContent,
        ]}
        renderItem={({ item }) => (
          <AlbumCard album={item} onPress={openDetail} />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>💾</Text>
            <Text style={styles.emptyText}>Henüz kayıt yok</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    padding: 14,
    gap: 10,
  },
  emptyContent: {
    flexGrow: 1,
    justifyContent: "center",
  },
  empty: {
    alignItems: "center",
    gap: 8,
  },
  emptyIcon: {
    fontSize: 40,
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: 15,
  },
});
