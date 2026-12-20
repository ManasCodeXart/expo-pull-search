import { Easing, type EasingFunctionFactory } from "react-native-reanimated";

export const MORPH_EASING: EasingFunctionFactory = Easing.bezier(
  0.22,
  1,
  0.36,
  1,
);

export const MORPH_OPEN_DURATION = 560;
export const MORPH_CLOSE_DURATION = 420;

export const MORPH_DURATION = MORPH_OPEN_DURATION;

export const MORPH_SLIDE_DISTANCE = 65;

export const MORPH_COLLAPSED = "collapsed";

export const MORPH_CONTENT_SPRING = {
  damping: 17,
  mass: 0.6,
  stiffness: 240,
} as const;

export const MORPH_PULL_SPRING = {
  damping: 22,
  mass: 0.7,
  overshootClamping: true,
  stiffness: 300,
} as const;
