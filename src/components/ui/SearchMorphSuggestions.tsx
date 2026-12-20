import { searchSuggestions } from "@/constants/mockSearchResults";
import {
  MORPH_EXPANDED_HEIGHT,
  verticalScale,
} from "@/constants/scaling";
import type { SearchSuggestion } from "@/constants/types";
import { memo } from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";

const AVATAR_SIZE = verticalScale(44);
const AVATAR_RADIUS = verticalScale(12);

const ROW_HEIGHT = AVATAR_SIZE;
const PANEL_PADDING_TOP = verticalScale(4);
const PANEL_PADDING_BOTTOM = verticalScale(20);

const VISIBLE_COUNT = 3;
const LIST_HEIGHT =
  MORPH_EXPANDED_HEIGHT - PANEL_PADDING_TOP - PANEL_PADDING_BOTTOM;
const ROW_GAP =
  (LIST_HEIGHT - VISIBLE_COUNT * ROW_HEIGHT) / (VISIBLE_COUNT - 1);

type SearchMorphSuggestionsProps = {
  width: number;
};

const SuggestionRow = memo(function SuggestionRow({
  suggestion,
}: {
  suggestion: SearchSuggestion;
}) {
  return (
    <View style={styles.row}>
      <Image
        accessibilityLabel={`${suggestion.name} avatar`}
        resizeMode="cover"
        source={suggestion.avatarSource}
        style={styles.avatar}
      />
      <View style={styles.textColumn}>
        <Text ellipsizeMode="tail" numberOfLines={1} style={styles.name}>
          {suggestion.name}
        </Text>
        <Text ellipsizeMode="tail" numberOfLines={1} style={styles.bio}>
          {suggestion.bio}
        </Text>
      </View>
    </View>
  );
});

SuggestionRow.displayName = "SuggestionRow";

function getItemLayout(
  _data: ArrayLike<SearchSuggestion> | null | undefined,
  index: number,
) {
  return {
    index,
    length: ROW_HEIGHT + ROW_GAP,
    offset: (ROW_HEIGHT + ROW_GAP) * index,
  };
}

const keyExtractor = (suggestion: SearchSuggestion) => suggestion.id;

const renderSuggestion = ({ item }: { item: SearchSuggestion }) => (
  <SuggestionRow suggestion={item} />
);

function SuggestionSeparator() {
  return <View style={styles.separator} />;
}

const SearchMorphSuggestions = memo(function SearchMorphSuggestions({
  width,
}: SearchMorphSuggestionsProps) {
  return (
    <View style={[styles.panel, { width }]}>
      <FlatList
        data={searchSuggestions}
        getItemLayout={getItemLayout}
        initialNumToRender={VISIBLE_COUNT}
        ItemSeparatorComponent={SuggestionSeparator}
        keyExtractor={keyExtractor}
        renderItem={renderSuggestion}
        showsVerticalScrollIndicator={false}
        style={styles.list}
      />
    </View>
  );
});

SearchMorphSuggestions.displayName = "SearchMorphSuggestions";

export { SearchMorphSuggestions };

const styles = StyleSheet.create({
  panel: {
    height: MORPH_EXPANDED_HEIGHT,
    paddingBottom: PANEL_PADDING_BOTTOM,
    paddingHorizontal: verticalScale(18),
    paddingTop: PANEL_PADDING_TOP,
  },
  list: {
    flexGrow: 0,
    height: LIST_HEIGHT,
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
    gap: verticalScale(12),
    height: ROW_HEIGHT,
  },
  separator: {
    height: ROW_GAP,
  },
  avatar: {
    borderRadius: AVATAR_RADIUS,
    height: AVATAR_SIZE,
    width: AVATAR_SIZE,
  },
  textColumn: {
    flex: 1,
    gap: verticalScale(2),
    minWidth: 0,
  },
  name: {
    color: "#111111",
    fontFamily: "ManropeBold",
    fontSize: verticalScale(16),
  },
  bio: {
    color: "#8A8A8A",
    fontFamily: "ManropeRegular",
    fontSize: verticalScale(13),
  },
});
