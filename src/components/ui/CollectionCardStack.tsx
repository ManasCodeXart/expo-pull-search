import { verticalScale } from "@/constants/scaling";
import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import CollectionCard, {
  type CollectionCardProps,
} from "./CollectionCard";
import PeekingCard from "./PeekingCard";

const backCardSource = require("../../../assets/images/dandadan.png");
const middleCardSource = require("../../../assets/images/arcane.png");

export type CollectionCardStackProps = Partial<CollectionCardProps> & {
  children?: ReactNode;
};

export default function CollectionCardStack({
  children,
  ...cardProps
}: CollectionCardStackProps) {
  return (
    <View style={styles.container}>
      <PeekingCard imageSource={backCardSource} style={styles.backCard} />
      <PeekingCard imageSource={middleCardSource} style={styles.middleCard} />
      <View style={styles.mainCard}>
        {children ?? <CollectionCard {...(cardProps as CollectionCardProps)} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: verticalScale(40),
    position: "relative",
  },
  backCard: {
    left: 0,
    position: "absolute",
    right: 0,
    top: 0,
    transform: [
      { translateX: verticalScale(-8) },
      { translateY: verticalScale(14) },
      { rotate: "-6deg" },
    ],
    zIndex: 1,
  },
  middleCard: {
    left: 0,
    position: "absolute",
    right: 0,
    top: 0,
    transform: [
      { translateX: verticalScale(8) },
      { translateY: verticalScale(26) },
      { rotate: "4deg" },
    ],
    zIndex: 2,
  },
  mainCard: {
    position: "relative",
    zIndex: 3,
  },
});
