import { verticalScale } from "@/constants/scaling";
import {
  Image,
  StyleSheet,
  View,
  type ImageSourcePropType,
  type StyleProp,
  type ViewStyle,
} from "react-native";

type PeekingCardProps = {
  imageSource: ImageSourcePropType;
  style?: StyleProp<ViewStyle>;
};

export default function PeekingCard({ imageSource, style }: PeekingCardProps) {
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.stroke, style]}
    >
      <View style={styles.clip}>
        <Image
          resizeMode="cover"
          source={imageSource}
          style={styles.image}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stroke: {
    backgroundColor: "#FFFFFF",
    borderRadius: verticalScale(36),
    padding: verticalScale(4),
  },
  clip: {
    borderRadius: verticalScale(32),
    height: verticalScale(240),
    overflow: "hidden",
  },
  image: {
    height: "100%",
    width: "100%",
  },
});
