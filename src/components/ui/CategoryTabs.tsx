import { verticalScale } from "@/constants/scaling";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export type CategoryKey = "recent" | "trending" | "topArt";

const TABS: readonly {
  emoji: string;
  key: CategoryKey;
  label: string;
}[] = [
  { emoji: "🚀", key: "recent", label: "Recent" },
  { emoji: "🔥", key: "trending", label: "Trending" },
  { emoji: "🏆", key: "topArt", label: "Top Art" },
];

const PILL_HEIGHT = verticalScale(52);
const PILL_RADIUS = PILL_HEIGHT / 2;
const PILL_SHADOW = `0px ${verticalScale(4)}px ${verticalScale(12)}px rgba(0, 0, 0, 0.08)`;

type CategoryTabsProps = {
  onChange?: (key: CategoryKey) => void;
};

export default function CategoryTabs({ onChange }: CategoryTabsProps) {
  const [activeKey, setActiveKey] = useState<CategoryKey>("recent");

  const handlePress = (key: CategoryKey) => {
    setActiveKey(key);
    onChange?.(key);
  };

  return (
    <View style={styles.row}>
      {TABS.map((tab) => {
        const isActive = tab.key === activeKey;
        return (
          <Pressable
            accessibilityLabel={tab.label}
            accessibilityRole="button"
            accessibilityState={{ selected: isActive }}
            key={tab.key}
            onPress={() => handlePress(tab.key)}
            style={[
              styles.pill,
              isActive ? styles.pillActive : styles.pillInactive,
            ]}
          >
            <Text
              style={[styles.pillText, isActive ? styles.textActive : styles.textInactive]}
            >
              {`${tab.emoji} ${tab.label}`}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: verticalScale(4),
    justifyContent: "center",
  },
  pill: {
    alignItems: "center",
    borderRadius: PILL_RADIUS,
    height: PILL_HEIGHT,
    justifyContent: "center",
    paddingHorizontal: verticalScale(18),
    paddingVertical: verticalScale(14),
  },
  pillActive: {
    backgroundColor: "#000000",
  },
  pillInactive: {
    backgroundColor: "#FFFFFF",
    borderColor: "#FFFFFF",
    borderWidth: verticalScale(1),
    boxShadow: PILL_SHADOW,
  },
  pillText: {
    fontFamily: "ManropeSemiBold",
    fontSize: verticalScale(16),
  },
  textActive: {
    color: "#FFFFFF",
  },
  textInactive: {
    color: "#111111",
  },
});
