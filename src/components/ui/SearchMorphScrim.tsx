import {
  SCRIM_BLUR_INTENSITY,
  SCRIM_DIM,
} from "@/constants/searchMorph";
import { BlurView } from "expo-blur";
import type { RefObject } from "react";
import {
  Pressable,
  StyleSheet,
  View,
  type ViewInstance,
  type ViewStyle,
} from "react-native";
import Animated, { type AnimatedStyle } from "react-native-reanimated";

type SearchMorphScrimProps = {
  blurStyle: AnimatedStyle<ViewStyle>;
  blurTargetRef?: RefObject<ViewInstance | null>;
  onDismiss: () => void;
  open: boolean;
};

export default function SearchMorphScrim({
  blurStyle,
  blurTargetRef,
  onDismiss,
  open,
}: SearchMorphScrimProps) {
  return (
    <>
      <Animated.View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, blurStyle]}
      >
        <BlurView
          blurMethod="dimezisBlurViewSdk31Plus"
          blurTarget={blurTargetRef}
          intensity={SCRIM_BLUR_INTENSITY}
          tint="light"
          style={StyleSheet.absoluteFill}
        />
        <View
          pointerEvents="none"
          style={[StyleSheet.absoluteFill, styles.scrimDim]}
        />
      </Animated.View>
      {open && (
        <Pressable
          accessibilityLabel="Close search"
          accessibilityRole="button"
          onPress={onDismiss}
          style={StyleSheet.absoluteFill}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  scrimDim: {
    backgroundColor: SCRIM_DIM,
  },
});
