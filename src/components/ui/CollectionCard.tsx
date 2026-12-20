import { verticalScale } from "@/constants/scaling";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  type DimensionValue,
  type ImageSourcePropType,
} from "react-native";

const CARD_RADIUS = verticalScale(45);
const IMAGE_STROKE_RADIUS = verticalScale(36);
const IMAGE_RADIUS = verticalScale(32);
const IMAGE_HEIGHT = verticalScale(240);
const BADGE_SIZE = verticalScale(56);
const BADGE_ICON_SIZE = verticalScale(26);
const BUTTON_HEIGHT = verticalScale(56);

const verifiedSource = require("../../../assets/images/BlueMark.png");
const compassSource = require("../../../assets/images/compas.png");
const activityIconSource = require("../../../assets/images/PieChart.png");
const collectionIconSource = require("../../../assets/images/shapes.png");

export type CollectionCardProps = {
  badgeCount: number | string;
  borderRadius?: number;
  floorPrice: string;
  height?: DimensionValue;
  imageSource: ImageSourcePropType;
  name: string;
  verified: boolean;
  width?: DimensionValue;
};

export default function CollectionCard({
  badgeCount,
  borderRadius = CARD_RADIUS,
  floorPrice,
  height,
  imageSource,
  name,
  verified,
  width,
}: CollectionCardProps) {
  const floorPriceValue = floorPrice.trim();
  const floorPriceText = `${floorPriceValue.startsWith("Floor price") ? "" : "Floor price "}${floorPriceValue}${floorPriceValue.includes("ETH") ? "" : " ETH"}`;

  return (
    <View style={[styles.card, { borderRadius, height, width }]}>
      <View style={styles.imageStroke}>
        <View style={styles.imageClip}>
          <Image
            accessibilityLabel={name}
            resizeMode="cover"
            source={imageSource}
            style={styles.image}
          />
          <View style={styles.badges}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{String(badgeCount)}</Text>
            </View>
            <View style={styles.badge}>
              <Image
                accessibilityLabel="Compass"
                resizeMode="contain"
                source={compassSource}
                style={styles.badgeIcon}
              />
            </View>
          </View>
        </View>
      </View>

      <View style={styles.infoRow}>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{name}</Text>
          {verified && (
            <Image
              accessibilityLabel="Verified"
              resizeMode="contain"
              source={verifiedSource}
              style={styles.verifiedIcon}
            />
          )}
        </View>
        <Text style={styles.floorPrice}>{floorPriceText}</Text>
      </View>

      <View style={styles.buttonRow}>
        <Pressable
          accessibilityLabel="Activity"
          accessibilityRole="button"
          style={[styles.button, styles.activityButton]}
        >
          <Image
            resizeMode="contain"
            source={activityIconSource}
            style={styles.buttonIcon}
          />
          <Text style={[styles.buttonText, styles.activityText]}>Activity</Text>
        </Pressable>
        <Pressable
          accessibilityLabel="Collection"
          accessibilityRole="button"
          style={[styles.button, styles.collectionButton]}
        >
          <Image
            resizeMode="contain"
            source={collectionIconSource}
            style={styles.buttonIcon}
          />
          <Text style={[styles.buttonText, styles.collectionText]}>
            Collection
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ECEDEB",
    borderRadius: CARD_RADIUS,
    padding: verticalScale(12),
  },
  imageStroke: {
    backgroundColor: "#FFFFFF",
    borderRadius: IMAGE_STROKE_RADIUS,
    padding: verticalScale(4),
  },
  imageClip: {
    borderRadius: IMAGE_RADIUS,
    height: IMAGE_HEIGHT,
    overflow: "hidden",
  },
  image: {
    height: "100%",
    width: "100%",
  },
  badges: {
    flexDirection: "row",
    gap: verticalScale(10),
    position: "absolute",
    right: verticalScale(12),
    top: verticalScale(12),
  },
  badge: {
    alignItems: "center",
    backgroundColor: "#74747481",
    borderRadius: BADGE_SIZE / 2,
    height: BADGE_SIZE,
    justifyContent: "center",
    width: BADGE_SIZE,
  },
  badgeText: {
    color: "#FFFFFF",
    fontFamily: "ManropeSemiBold",
    fontSize: verticalScale(18),
  },
  badgeIcon: {
    height: BADGE_ICON_SIZE,
    width: BADGE_ICON_SIZE,
  },
  infoRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: verticalScale(14),
  },
  nameRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: verticalScale(8),
  },
  name: {
    color: "#111111",
    fontFamily: "ManropeBold",
    fontSize: verticalScale(25),
  },
  verifiedIcon: {
    height: verticalScale(22),
    width: verticalScale(22),
  },
  floorPrice: {
    color: "#8A8A8A",
    fontFamily: "ManropeMedium",
    fontSize: verticalScale(19),
  },
  buttonRow: {
    flexDirection: "row",
    gap: verticalScale(12),
    marginTop: verticalScale(6),
  },
  button: {
    alignItems: "center",
    borderRadius: BUTTON_HEIGHT / 2,
    flex: 1,
    flexDirection: "row",
    gap: verticalScale(8),
    height: BUTTON_HEIGHT,
    justifyContent: "center",
  },
  activityButton: {
    backgroundColor: "#FFFFFF",
  },
  collectionButton: {
    backgroundColor: "#000000",
  },
  buttonIcon: {
    height: verticalScale(20),
    width: verticalScale(20),
  },
  buttonText: {
    fontFamily: "ManropeMedium",
    fontSize: verticalScale(17),
  },
  activityText: {
    color: "#111111",
  },
  collectionText: {
    color: "#FFFFFF",
  },
});
