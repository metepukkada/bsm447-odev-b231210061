import { SavedAlbumsProvider } from "@/context/SavedAlbumsContext";
import type { RootStackParamList, TabParamList } from "@/navigation/types";
import { AlbumDetailScreen } from "@/screens/AlbumDetailScreen";
import { AlbumListScreen } from "@/screens/AlbumListScreen";
import { SavedAlbumsScreen } from "@/screens/SavedAlbumsScreen";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { DarkTheme, NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { Text } from "react-native";

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: "#38BDF8",
    background: "#0F131A",
    card: "#141922",
  },
};

function Tabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="AlbumList"
        component={AlbumListScreen}
        options={{
          title: "Albümler",
          tabBarIcon: () => <Text>🎼</Text>,
        }}
      />
      <Tab.Screen
        name="Saved"
        component={SavedAlbumsScreen}
        options={{
          title: "Kaydedilenler",
          tabBarIcon: () => <Text>💾</Text>,
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SavedAlbumsProvider>
      <NavigationContainer theme={theme}>
        <StatusBar style="light" />
        <Stack.Navigator>
          <Stack.Screen
            name="Tabs"
            component={Tabs}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="AlbumDetail"
            component={AlbumDetailScreen}
            options={{ title: "Detay" }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SavedAlbumsProvider>
  );
}
