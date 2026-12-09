import { colors } from "@/constants/colors";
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
import { SafeAreaProvider } from "react-native-safe-area-context";

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

// React Navigation colors headers, the tab bar and screen backgrounds from this theme.
const theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: colors.primary,
    background: colors.background,
    card: colors.header,
    text: colors.textStrong,
    border: colors.border,
  },
};

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
      }}
    >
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
    <SafeAreaProvider>
      <SavedAlbumsProvider>
        <NavigationContainer theme={theme}>
          {/* light icons on the dark header */}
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
    </SafeAreaProvider>
  );
}
