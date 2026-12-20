import { Dimensions, PixelRatio } from "react-native";

const GUIDELINE_BASE_HEIGHT = 812;

export const verticalScale = (size: number) => {
  const { width, height } = Dimensions.get("window");
  const longDimension = Math.max(width, height);
  return PixelRatio.roundToNearestPixel(
    (longDimension / GUIDELINE_BASE_HEIGHT) * size,
  );
};

export const MORPH_COLLAPSED_WIDTH = verticalScale(290);
export const MORPH_EXPANDED_WIDTH = verticalScale(400);
export const MORPH_EXPANDED_HEIGHT = verticalScale(240);
