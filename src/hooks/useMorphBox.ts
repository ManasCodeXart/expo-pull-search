import { useEffect, useRef } from "react";
import {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import {
  MORPH_CLOSE_DURATION,
  MORPH_EASING,
  MORPH_OPEN_DURATION,
} from "../constants/constants";
import type { UseMorphBoxOptions } from "../constants/types";

const MIN_TRANSITION_DURATION = 120;

function useMorphBox({
  active,
  collapsedSize,
  expandedSize,
  containerWidth,
  openDuration = MORPH_OPEN_DURATION,
  closeDuration = MORPH_CLOSE_DURATION,
  openEasing = MORPH_EASING,
  closeEasing = MORPH_EASING,
  onCollapseComplete,
}: UseMorphBoxOptions) {
  const openProgress = useSharedValue(active ? 1 : 0);
  const onCollapseCompleteRef = useRef(onCollapseComplete);
  const prevActiveRef = useRef(active);

  useEffect(() => {
    onCollapseCompleteRef.current = onCollapseComplete;
  }, [onCollapseComplete]);

  useEffect(() => {
    if (prevActiveRef.current === active) return;
    prevActiveRef.current = active;

    const current = Math.min(Math.max(openProgress.value, 0), 1);

    if (active) {
      if (current >= 0.999) {
        openProgress.value = 1;
        return;
      }
      openProgress.value = withTiming(1, {
        duration: Math.max(
          MIN_TRANSITION_DURATION,
          Math.round(openDuration * (1 - current)),
        ),
        easing: openEasing,
      });
      return;
    }

    if (current <= 0.001) {
      openProgress.value = 0;
      onCollapseCompleteRef.current?.();
      return;
    }

    const notifyCollapsed = () => {
      onCollapseCompleteRef.current?.();
    };

    openProgress.value = withTiming(
      0,
      {
        duration: Math.max(
          MIN_TRANSITION_DURATION,
          Math.round(closeDuration * current),
        ),
        easing: closeEasing,
      },
      (finished) => {
        if (finished) {
          openProgress.value = 0;
          runOnJS(notifyCollapsed)();
        }
      },
    );
  }, [
    active,
    closeDuration,
    closeEasing,
    openDuration,
    openEasing,
    openProgress,
  ]);

  const boxStyle = useAnimatedStyle(() => {
    const progress = Math.min(Math.max(openProgress.value, 0), 1);
    const width =
      collapsedSize.w + (expandedSize.w - collapsedSize.w) * progress;
    const height =
      collapsedSize.h + (expandedSize.h - collapsedSize.h) * progress;
    const left =
      containerWidth === undefined ? undefined : (containerWidth - width) / 2;
    return { height, left, width };
  });

  return { boxStyle, openProgress };
}

export { useMorphBox };
