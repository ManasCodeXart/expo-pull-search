import { verticalScale } from "@/constants/scaling";
import { Image, StyleSheet, Text, View } from "react-native";

const LOGO_SIZE = verticalScale(24);
const AVATAR_SIZE = verticalScale(44);
const LOGO_BADGE_SIZE = AVATAR_SIZE;
const SLOT_WIDTH = AVATAR_SIZE;

export const HEADER_ROW_HEIGHT = verticalScale(44);
export const HEADER_TOP_PADDING = verticalScale(12);

const logoSource = require("../../../assets/images/HeaderLogo.png");
const avatarSource = require("../../../assets/images/avatar.png");

type HeaderProps = {
  topInset: number;
};

export default function Header({ topInset }: HeaderProps) {
  return (
    <View
      style={[styles.container, { paddingTop: topInset + HEADER_TOP_PADDING }]}
    >
      <View style={styles.row}>
        <View style={styles.slotLeft}>
          <View style={styles.logoBadge}>
            <Image
              accessibilityLabel="Logo"
              resizeMode="contain"
              source={logoSource}
              style={styles.logo}
            />
          </View>
        </View>
        <View style={styles.slotCenter}>
          <Text style={styles.title}>NFT Marketplace</Text>
        </View>
        <View style={styles.slotRight}>
          <Image
            accessibilityLabel="Avatar"
            resizeMode="cover"
            source={avatarSource}
            style={styles.avatar}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: verticalScale(20),
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
    height: HEADER_ROW_HEIGHT,
  },
  slotLeft: {
    alignItems: "flex-start",
    justifyContent: "center",
    width: SLOT_WIDTH,
  },
  slotCenter: {
    flex: 1,
  },
  slotRight: {
    alignItems: "flex-end",
    justifyContent: "center",
    width: SLOT_WIDTH,
  },
  logoBadge: {
    alignItems: "center",
    backgroundColor: "#d9d9d98c",
    borderRadius: LOGO_BADGE_SIZE / 2,
    height: LOGO_BADGE_SIZE,
    justifyContent: "center",
    width: LOGO_BADGE_SIZE,
  },
  logo: {
    height: LOGO_SIZE,
    width: LOGO_SIZE,
  },
  avatar: {
    borderRadius: AVATAR_SIZE / 2,
    height: AVATAR_SIZE,
    width: AVATAR_SIZE,
  },
  title: {
    color: "#111111",
    fontFamily: "ManropeMedium",
    fontSize: verticalScale(17),
    textAlign: "center",
  },
});
