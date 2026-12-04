import { AlbumCard } from "@/components/AlbumCard";
import { useClassicalAlbums } from "@/hooks/use-classical-albums";
import { useRecentSearches } from "@/hooks/use-recent-searches";
import type { ITunesAlbumResult } from "@/lib/types";
import type { RootStackParamList } from "@/navigation/types";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export function AlbumListScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const albums = useClassicalAlbums();
  const { recentSearches, addSearch } = useRecentSearches();
  const [query, setQuery] = useState("");

  const search = query.trim().toLowerCase();
  const filteredAlbums = albums.filter((album) =>
    album.collectionName.toLowerCase().includes(search)
  );

  const openDetail = (album: ITunesAlbumResult) => {
    navigation.navigate("AlbumDetail", { album });
  };

  const selectRecent = (term: string) => {
    setQuery(term);
    addSearch(term);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TextInput
          style={styles.searchInput}
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={() => addSearch(query)}
          placeholder="Albüm ara"
          placeholderTextColor="#6B7280"
          returnKeyType="search"
        />
        <View style={styles.chipRow}>
          {recentSearches.map((term) => (
            <Pressable
              key={term}
              onPress={() => selectRecent(term)}
              style={styles.chip}
            >
              <Text style={styles.chipText}>{term}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <FlatList
        data={filteredAlbums}
        keyExtractor={(item) => String(item.collectionId)}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <AlbumCard album={item} onPress={openDetail} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F131A",
  },
  header: {
    padding: 14,
    gap: 10,
  },
  searchInput: {
    backgroundColor: "#181C24",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: "#F3F4F6",
    fontSize: 14,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  chip: {
    backgroundColor: "#1D283A",
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipText: {
    color: "#BAE6FD",
    fontSize: 12,
  },
  listContent: {
    paddingHorizontal: 14,
    paddingBottom: 24,
    gap: 10,
  },
});
