import { AlbumCard } from "@/components/AlbumCard";
import { colors } from "@/constants/colors";
import { useClassicalAlbums } from "@/hooks/use-classical-albums";
import { useRecentSearches } from "@/hooks/use-recent-searches";
import type { ITunesAlbumResult } from "@/lib/types";
import type { RootStackParamList } from "@/navigation/types";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import {
  ActivityIndicator,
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
  const { albums, loading, error, reload } = useClassicalAlbums();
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
          placeholderTextColor={colors.placeholder}
          returnKeyType="search"
          keyboardAppearance="dark"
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

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.message}>Yükleniyor…</Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.message}>
            Albümler yüklenemedi. İnternet bağlantını kontrol et.
          </Text>
          <Pressable onPress={reload} style={styles.retryButton}>
            <Text style={styles.retryText}>Tekrar dene</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={filteredAlbums}
          keyExtractor={(item) => String(item.collectionId)}
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <AlbumCard album={item} onPress={openDetail} />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: 14,
    gap: 10,
  },
  searchInput: {
    backgroundColor: colors.surface,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: colors.text,
    fontSize: 14,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  chip: {
    backgroundColor: colors.chip,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipText: {
    color: colors.primarySoft,
    fontSize: 12,
  },
  listContent: {
    paddingHorizontal: 14,
    paddingBottom: 24,
    gap: 10,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 12,
  },
  message: {
    color: colors.textMuted,
    fontSize: 14,
    textAlign: "center",
  },
  retryButton: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  retryText: {
    color: colors.onPrimary,
    fontSize: 14,
    fontWeight: "700",
  },
});
