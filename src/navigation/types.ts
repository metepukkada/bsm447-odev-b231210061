import type { ITunesAlbumResult } from "@/lib/types";
import type { NavigatorScreenParams } from "@react-navigation/native";

export type TabParamList = {
  AlbumList: undefined;
  Saved: undefined;
};

export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabParamList>;
  AlbumDetail: { album: ITunesAlbumResult };
};
