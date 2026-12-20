import { useEffect } from "react";
import {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import {
  MORPH_CONTENT_SPRING,
  MORPH_EASING,
  MORPH_OPEN_DURATION,
  MORPH_SLIDE_DISTANCE,
} from "../constants/constants";
import type { UseMorphContentOptions } from "../constants/types";

const CONTENT_REVEAL_START = 0.14;
const CONTENT_REVEAL_SPAN = 0.76;

function useMorphContent({
  active,
  progress: externalProgress,
  direction = 0,
  duration = MORPH_OPEN_DURATION,
  easing = MORPH_EASING,
  slideDistance = MORPH_SLIDE_DISTANCE,
}: UseMorphContentOptions) {
  const internalProgress = useSharedValue(active ? 1 : 0);
  const scaleSettle = useSharedValue(active ? 1 : 0);
  const activeShared = useSharedValue(active ? 1 : 0);
  const directionShared = useSharedValue(direction);
  const slideDistanceShared = useSharedValue(slideDistance);
  const progress = externalProgress ?? internalProgress;

  useEffect(() => {
    directionShared.value = direction;
    slideDistanceShared.value = slideDistance;
  }, [direction, slideDistance, directionShared, slideDistanceShared]);

  useEffect(() => {
    activeShared.value = active ? 1 : 0;
    scaleSettle.value = withSpring(active ? 1 : 0, MORPH_CONTENT_SPRING);
    if (!externalProgress) {
      internalProgress.value = withTiming(active ? 1 : 0, { duration, easing });
    }
  }, [
    active,
    activeShared,
    direction,
    duration,
    easing,
    externalProgress,
    internalProgress,
    scaleSettle,
  ]);

  const style = useAnimatedStyle(() => {
    const p = Math.min(Math.max(progress.value, 0), 1);
    const reveal = Math.min(
      Math.max((p - CONTENT_REVEAL_START) / CONTENT_REVEAL_SPAN, 0),
      1,
    );
    const dir = directionShared.value;
    const travel = dir === 0 ? 0 : dir * slideDistanceShared.value;
    const translateX = activeShared.value
      ? travel * (1 - p)
      : -travel * (1 - p);
    const scale = 0.97 + 0.03 * scaleSettle.value;

    return {
      opacity: reveal,
      transform: [{ translateX }, { scale }],
    };
  });

  return { progress, style };
}

export { useMorphContent };
