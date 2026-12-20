import {
  BAR_RADIUS,
  PANEL_RADIUS,
  SHADOW_HANDOFF,
} from "@/constants/searchMorph";
import type { MorphSize } from "@/constants/types";
import {
  interpolate,
  useAnimatedStyle,
  type SharedValue,
} from "react-native-reanimated";

type UseSearchMorphStylesOptions = {
  anchorTop: number;
  collapsedSize: MorphSize;
  expandedSize: MorphSize;
  expandedWidth: number;
  openProgress: SharedValue<number>;
  scrollOffsetY?: SharedValue<number>;
};

function useSearchMorphStyles({
  anchorTop,
  collapsedSize,
  expandedSize,
  expandedWidth,
  openProgress,
  scrollOffsetY,
}: UseSearchMorphStylesOptions) {
  const radiusStyle = useAnimatedStyle(() => ({
    borderRadius: interpolate(
      openProgress.value,
      [0, 1],
      [BAR_RADIUS, PANEL_RADIUS],
    ),
  }));
  const barShadowOpacityStyle = useAnimatedStyle(() => {
    const p = Math.min(Math.max(openProgress.value, 0), 1);
    return { opacity: Math.max(0, 1 - p / SHADOW_HANDOFF) };
  });
  const cardShadowStyle = useAnimatedStyle(() => {
    const p = Math.min(Math.max(openProgress.value, 0), 1);
    const height = collapsedSize.h + (expandedSize.h - collapsedSize.h) * p;
    const width = collapsedSize.w + (expandedSize.w - collapsedSize.w) * p;
    return {
      opacity: Math.min(1, p / SHADOW_HANDOFF),
      transform: [
        { translateY: (height - expandedSize.h) / 2 },
        { scaleY: height / expandedSize.h },
        { scaleX: width / Math.max(1, expandedWidth) },
      ],
    };
  });
  const blurStyle = useAnimatedStyle(() => ({
    opacity: openProgress.value,
  }));
  const anchorStyle = useAnimatedStyle(() => ({
    top: anchorTop - (scrollOffsetY?.value ?? 0),
  }));

  return {
    anchorStyle,
    barShadowOpacityStyle,
    blurStyle,
    cardShadowStyle,
    radiusStyle,
  };
}

export { useSearchMorphStyles };
