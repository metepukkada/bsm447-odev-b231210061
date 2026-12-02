import type { ITunesAPIResult } from "@/lib/types";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function HomeScreen() {
  const [albums, setAlbums] = useState<ITunesAPIResult["results"]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAlbums() {
      try {
        const response = await fetch(
          "https://itunes.apple.com/search?limit=25&term=jazz&entity=album"
        );
        const data: ITunesAPIResult = await response.json();
        setAlbums(data.results);
      } catch (error) {
        console.error("Veri çekme hatası:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchAlbums();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.listContainer}>
      <Text style={styles.header}>iTunes API Result:</Text>
      {albums.map((album, index) => (
        <Pressable
          style={({ pressed }) => [
            styles.card,
            { backgroundColor: index % 2 === 0 ? "#F0F0F0" : "#DFDFDF" },
            pressed && { opacity: 0.7 },
          ]}
          key={album.collectionId}
          onPress={() => {
            if (Platform.OS === "web") {
              window.alert(
                "Album clicked: " +
                  album.collectionName +
                  "\n" +
                  "URL: " +
                  album.collectionViewUrl
              );
            } else {
              Alert.alert(
                "Album clicked: " +
                  album.collectionName,
                  "URL: " +
                  album.collectionViewUrl,
                [
                  {
                    text: "Linki Aç",
                    onPress: () => Linking.openURL(album.collectionViewUrl),
                  },
                ]
              );
            }
          }}
        >
          <Text>Album Name: {album.collectionName}</Text>
          <Text>Artist Name: {album.artistName}</Text>
          <Text>Release Date: {album.releaseDate}</Text>
          <Text>Genre: {album.primaryGenreName}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  listContainer: {
    paddingTop: 50, 
    paddingBottom: 20,
  },
  header: {
    fontSize: 18,
    fontWeight: "bold",
    padding: 10,
  },
  card: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
});
