import {
  BAR_RADIUS,
  BAR_SHADOW_BLUR,
  BAR_SHADOW_OFFSET_Y,
  BAR_SHADOW_OPACITY,
  CARD_SHADOW_BLUR,
  CARD_SHADOW_OFFSET_Y,
  CARD_SHADOW_OPACITY,
  PANEL_RADIUS,
} from "@/constants/searchMorph";
import type { MorphSize } from "@/constants/types";
import { StyleSheet, type ViewStyle } from "react-native";
import Animated, { type AnimatedStyle } from "react-native-reanimated";

type SearchMorphShadowsProps = {
  barShadowLeft: number;
  barShadowOpacityStyle: AnimatedStyle<ViewStyle>;
  cardShadowLeft: number;
  cardShadowStyle: AnimatedStyle<ViewStyle>;
  collapsedSize: MorphSize;
  expandedSize: MorphSize;
  expandedWidth: number;
};

export default function SearchMorphShadows({
  barShadowLeft,
  barShadowOpacityStyle,
  cardShadowLeft,
  cardShadowStyle,
  collapsedSize,
  expandedSize,
  expandedWidth,
}: SearchMorphShadowsProps) {
  return (
    <>
      <Animated.View
        pointerEvents="none"
        style={[
          styles.shadowLayer,
          styles.barShadow,
          barShadowOpacityStyle,
          {
            height: collapsedSize.h,
            left: barShadowLeft,
            width: collapsedSize.w,
          },
        ]}
      />
      <Animated.View
        pointerEvents="none"
        style={[
          styles.shadowLayer,
          styles.cardShadow,
          cardShadowStyle,
          {
            height: expandedSize.h,
            left: cardShadowLeft,
            width: expandedWidth,
          },
        ]}
      />
    </>
  );
}

const styles = StyleSheet.create({
  shadowLayer: {
    position: "absolute",
    top: 0,
  },
  barShadow: {
    borderRadius: BAR_RADIUS,
    boxShadow: `0px ${BAR_SHADOW_OFFSET_Y}px ${BAR_SHADOW_BLUR}px rgba(0, 0, 0, ${BAR_SHADOW_OPACITY})`,
  },
  cardShadow: {
    borderRadius: PANEL_RADIUS,
    boxShadow: `0px ${CARD_SHADOW_OFFSET_Y}px ${CARD_SHADOW_BLUR}px rgba(0, 0, 0, ${CARD_SHADOW_OPACITY})`,
  },
});
