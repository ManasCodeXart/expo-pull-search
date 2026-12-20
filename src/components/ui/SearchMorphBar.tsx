import {
  BAR_HEIGHT,
  ICON_COLOR,
  PLACEHOLDER,
  PLACEHOLDER_COLOR,
  SEARCH_ICON_SIZE,
  TEXT_COLOR,
} from "@/constants/searchMorph";
import { verticalScale } from "@/constants/scaling";
import { MagnifyingGlass } from "phosphor-react-native";
import type { RefObject } from "react";
import {
  Pressable,
  StyleSheet,
  TextInput,
  type TextInputInstance,
} from "react-native";

type SearchMorphBarProps = {
  inputRef: RefObject<TextInputInstance | null>;
  onBarPress: () => void;
  onChangeQuery: (text: string) => void;
  onFocus: () => void;
  query: string;
};

export default function SearchMorphBar({
  inputRef,
  onBarPress,
  onChangeQuery,
  onFocus,
  query,
}: SearchMorphBarProps) {
  return (
    <Pressable
      accessibilityLabel="Search"
      accessibilityRole="search"
      onPress={onBarPress}
      style={styles.bar}
    >
      <MagnifyingGlass
        color={ICON_COLOR}
        size={SEARCH_ICON_SIZE}
        weight="regular"
      />
      <TextInput
        ref={inputRef}
        autoCapitalize="none"
        autoCorrect={false}
        onChangeText={onChangeQuery}
        onFocus={onFocus}
        placeholder={PLACEHOLDER}
        placeholderTextColor={PLACEHOLDER_COLOR}
        returnKeyType="search"
        selectionColor="#111111"
        style={styles.input}
        value={query}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    alignItems: "center",
    flexDirection: "row",
    gap: verticalScale(10),
    height: BAR_HEIGHT,
    paddingHorizontal: verticalScale(18),
    width: "100%",
  },
  input: {
    color: TEXT_COLOR,
    flex: 1,
    fontFamily: "ManropeRegular",
    fontSize: verticalScale(16),
    height: BAR_HEIGHT,
    paddingBottom: 0,
    paddingTop: verticalScale(2),
  },
});
