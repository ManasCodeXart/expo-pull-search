import CategoryTabs from "@/components/ui/CategoryTabs";
import CollectionCardStack from "@/components/ui/CollectionCardStack";
import Header, {
  HEADER_ROW_HEIGHT,
  HEADER_TOP_PADDING,
} from "@/components/ui/Header";
import SearchMorph from "@/components/SearchMorph";
import { MORPH_PULL_SPRING } from "@/constants/constants";
import { verticalScale } from "@/constants/scaling";
import { BlurTargetView } from "expo-blur";
import { memo, useCallback, useRef, useState } from "react";
import { StyleSheet, Text, View, type ViewInstance } from "react-native";
import {
  GestureDetector,
  useNativeGesture,
  usePanGesture,
  useSimultaneousGestures,
} from "react-native-gesture-handler";
import Animated, {
  runOnJS,
  useAnimatedScrollHandler,
  useSharedValue,
  withSpring,
  type SharedValue,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const PULL_RAW_MAX = verticalScale(320);
const COMMIT_PROGRESS = 0.65;
const SEARCH_TOP_GAP = verticalScale(16);
const SEARCH_BAR_HEIGHT = verticalScale(52);
const FEED_TOP_GAP = verticalScale(24);

function springPullBack(
  progress: SharedValue<number>,
  active: SharedValue<boolean>,
  onSettled: (locked: boolean) => void,
) {
  "worklet";
  if (!active.value) {
    progress.value = 0;
    return;
  }
  progress.value = withSpring(0, MORPH_PULL_SPRING, (finished) => {
    if (finished) {
      active.value = false;
      runOnJS(onSettled)(false);
    }
  });
}

const FeedContent = memo(function FeedContent({
  topInset,
}: {
  topInset: number;
}) {
  return (
    <>
      <Header topInset={topInset} />
      <View style={styles.searchClearance} />
      <View style={styles.feed}>
        <CategoryTabs />
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Collection</Text>
          <Text style={styles.sectionAction}>View all</Text>
        </View>
        <CollectionCardStack
          badgeCount={20}
          floorPrice="6.968"
          imageSource={require("../../assets/images/CardPicture.png")}
          name="Azuki"
          verified
        />
        <CollectionCardStack
          badgeCount={20}
          floorPrice="6.968"
          imageSource={require("../../assets/images/dandadan.png")}
          name="Azuki"
          verified
        />
        <CollectionCardStack
          badgeCount={20}
          floorPrice="6.968"
          imageSource={require("../../assets/images/arcane.png")}
          name="Azuki"
          verified
        />
      </View>
    </>
  );
});

export default function SearchScreen() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [pullLocked, setPullLocked] = useState(false);
  const insets = useSafeAreaInsets();
  const blurTargetRef = useRef<ViewInstance>(null);
  const scrollLocked = open || closing || pullLocked;
  const panEnabled = !open && !closing;

  const scrollOffsetY = useSharedValue(0);
  const pullProgress = useSharedValue(0);
  const pullActive = useSharedValue(false);
  const pullBaseY = useSharedValue(-1);
  const pullStartProgress = useSharedValue(0);
  const pullStartedAtTop = useSharedValue(false);
  const pullHandled = useSharedValue(false);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollOffsetY.value = event.contentOffset.y;
    },
  });

  const panGesture = usePanGesture({
    activeOffsetY: verticalScale(8),
    cancelsTouchesInView: false,
    enabled: panEnabled,
    failOffsetX: [-verticalScale(12), verticalScale(12)],
    onBegin: () => {
      pullHandled.value = false;
      pullBaseY.value = -1;
      if (!pullActive.value) {
        pullProgress.value = 0;
      }
      pullStartedAtTop.value = scrollOffsetY.value <= 0;
    },
    onUpdate: (event) => {
      if (!pullStartedAtTop.value || scrollOffsetY.value > 0) {
        pullBaseY.value = -1;
        return;
      }
      if (event.translationY <= 0) return;
      if (pullBaseY.value < 0) {
        pullBaseY.value = event.translationY;
        pullStartProgress.value = Math.min(
          Math.max(pullProgress.value, 0),
          1,
        );
      }
      const rawPull = Math.max(0, event.translationY - pullBaseY.value);
      const t = Math.min(rawPull / PULL_RAW_MAX, 1);
      const eased = 1 - (1 - t) * (1 - t);
      if (!pullActive.value) {
        runOnJS(setPullLocked)(true);
      }
      const start = pullStartProgress.value;
      pullProgress.value = start + (1 - start) * eased;
      pullActive.value = true;
    },
    onDeactivate: (event) => {
      pullHandled.value = true;
      pullBaseY.value = -1;
      if (
        !event.canceled &&
        pullActive.value &&
        pullProgress.value >= COMMIT_PROGRESS
      ) {
        pullActive.value = false;
        pullProgress.value = 0;
        runOnJS(setOpen)(true);
        runOnJS(setPullLocked)(false);
      } else {
        springPullBack(pullProgress, pullActive, setPullLocked);
      }
    },
    onFinalize: () => {
      pullBaseY.value = -1;
      if (!pullHandled.value && pullActive.value) {
        pullHandled.value = true;
        springPullBack(pullProgress, pullActive, setPullLocked);
      }
    },
  });

  const nativeScrollGesture = useNativeGesture({ enabled: !scrollLocked });
  const composedGesture = useSimultaneousGestures(
    panGesture,
    nativeScrollGesture,
  );

  const handleClose = useCallback(() => {
    setOpen(false);
    setClosing(true);
  }, []);

  const handleOpen = useCallback(() => {
    setClosing(false);
    setOpen(true);
  }, []);

  const handleCollapseComplete = useCallback(() => {
    setClosing(false);
  }, []);

  return (
    <View style={styles.root}>
      <BlurTargetView ref={blurTargetRef} style={styles.background}>
        <GestureDetector gesture={composedGesture}>
          <Animated.ScrollView
            bounces={false}
            onScroll={scrollHandler}
            scrollEnabled={!scrollLocked}
            overScrollMode="never"
            scrollEventThrottle={16}
            style={styles.scroll}
          >
            <FeedContent topInset={insets.top} />
          </Animated.ScrollView>
        </GestureDetector>
      </BlurTargetView>

      <SearchMorph
        anchorTop={
          insets.top + HEADER_TOP_PADDING + HEADER_ROW_HEIGHT + SEARCH_TOP_GAP
        }
        blurTargetRef={blurTargetRef}
        onClose={handleClose}
        onCollapseComplete={handleCollapseComplete}
        onOpen={handleOpen}
        open={open}
        pullActive={pullActive}
        pullProgress={pullProgress}
        scrollOffsetY={scrollOffsetY}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: "#F5F5F5",
    flex: 1,
  },
  background: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  searchClearance: {
    height: SEARCH_TOP_GAP + SEARCH_BAR_HEIGHT + FEED_TOP_GAP,
  },
  feed: {
    gap: verticalScale(20),
    paddingHorizontal: verticalScale(20),
  },
  sectionHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  sectionTitle: {
    color: "#111111",
    fontFamily: "ManropeBold",
    fontSize: verticalScale(20),
    marginTop: verticalScale(20),
  },
  sectionAction: {
    color: "#7C6FD8",
    fontFamily: "ManropeSemiBold",
    fontSize: verticalScale(16),
  },
});
