import {
  BAR_HEIGHT,
  CARD_BACKGROUND,
  H_PADDING,
  PANEL_KEY,
} from "@/constants/searchMorph";
import {
  MORPH_COLLAPSED_WIDTH,
  MORPH_EXPANDED_HEIGHT,
  MORPH_EXPANDED_WIDTH,
} from "@/constants/scaling";
import { useMorphBox } from "@/hooks/useMorphBox";
import { useMorphSizeMap } from "@/hooks/useMorphSizeMap";
import { useSearchMorphPull } from "@/hooks/useSearchMorphPull";
import { useSearchMorphStyles } from "@/hooks/useSearchMorphStyles";
import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from "react";
import {
  BackHandler,
  Keyboard,
  StyleSheet,
  useWindowDimensions,
  View,
  type TextInputInstance,
  type ViewInstance,
} from "react-native";
import Animated, { type SharedValue } from "react-native-reanimated";

import { MorphContentLayer } from "./MorphContentLayer";
import SearchMorphBar from "./ui/SearchMorphBar";
import SearchMorphScrim from "./ui/SearchMorphScrim";
import SearchMorphShadows from "./ui/SearchMorphShadows";
import { SearchMorphSuggestions } from "./ui/SearchMorphSuggestions";

type SearchMorphProps = {
  anchorTop?: number;
  blurTargetRef?: RefObject<ViewInstance | null>;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  onCollapseComplete?: () => void;
  pullActive?: SharedValue<boolean>;
  pullProgress?: SharedValue<number>;
  scrollOffsetY?: SharedValue<number>;
};

function SearchMorph({
  anchorTop = 0,
  blurTargetRef,
  open,
  onOpen,
  onClose,
  onCollapseComplete,
  pullActive,
  pullProgress,
  scrollOffsetY,
}: SearchMorphProps) {
  const { measure, sizes } = useMorphSizeMap();
  const { width: screenWidth } = useWindowDimensions();
  const [query, setQuery] = useState("");
  const inputRef = useRef<TextInputInstance>(null);

  const cardWidth = Math.max(0, screenWidth - H_PADDING * 2);
  const expandedWidth = Math.min(MORPH_EXPANDED_WIDTH, cardWidth);
  const collapsedSize = useMemo(
    () => ({ w: Math.min(MORPH_COLLAPSED_WIDTH, expandedWidth), h: BAR_HEIGHT }),
    [expandedWidth],
  );

  const handleCollapseComplete = useCallback(() => {
    onCollapseComplete?.();
  }, [onCollapseComplete]);

  const panelHeight = sizes[PANEL_KEY]?.h ?? MORPH_EXPANDED_HEIGHT;
  const expandedSize = useMemo(
    () => ({ w: expandedWidth, h: BAR_HEIGHT + panelHeight }),
    [expandedWidth, panelHeight],
  );

  const { boxStyle, openProgress } = useMorphBox({
    active: open,
    collapsedSize,
    containerWidth: screenWidth,
    expandedSize,
    onCollapseComplete: handleCollapseComplete,
  });

  useSearchMorphPull({ openProgress, pullActive, pullProgress });

  const {
    anchorStyle,
    barShadowOpacityStyle,
    blurStyle,
    cardShadowStyle,
    radiusStyle,
  } = useSearchMorphStyles({
    anchorTop,
    collapsedSize,
    expandedSize,
    expandedWidth,
    openProgress,
    scrollOffsetY,
  });

  const barShadowLeft = (screenWidth - collapsedSize.w) / 2;
  const cardShadowLeft = (screenWidth - expandedWidth) / 2;

  const handleOpen = useCallback(() => {
    onOpen();
  }, [onOpen]);

  const handleBarPress = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  const handleDismiss = useCallback(() => {
    inputRef.current?.blur();
    Keyboard.dismiss();
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        handleDismiss();
        return true;
      },
    );
    return () => subscription.remove();
  }, [handleDismiss, open]);

  return (
    <View pointerEvents="box-none" style={styles.host}>
      <SearchMorphScrim
        blurStyle={blurStyle}
        blurTargetRef={blurTargetRef}
        onDismiss={handleDismiss}
        open={open}
      />
      <Animated.View
        pointerEvents="box-none"
        style={[styles.cardLayer, anchorStyle]}
      >
        <SearchMorphShadows
          barShadowLeft={barShadowLeft}
          barShadowOpacityStyle={barShadowOpacityStyle}
          cardShadowLeft={cardShadowLeft}
          cardShadowStyle={cardShadowStyle}
          collapsedSize={collapsedSize}
          expandedSize={expandedSize}
          expandedWidth={expandedWidth}
        />
        <Animated.View
          style={[styles.card, { width: collapsedSize.w }, boxStyle, radiusStyle]}
        >
          <Animated.View
            style={[styles.cardInner, StyleSheet.absoluteFill, radiusStyle]}
          >
            <SearchMorphBar
              inputRef={inputRef}
              onBarPress={handleBarPress}
              onChangeQuery={setQuery}
              onFocus={handleOpen}
              query={query}
            />
            <View style={[styles.contentHost, { top: BAR_HEIGHT }]}>
              <MorphContentLayer
                active={open}
                contentKey={PANEL_KEY}
                onMeasure={measure}
                progress={openProgress}
              >
                <SearchMorphSuggestions width={expandedWidth} />
              </MorphContentLayer>
            </View>
          </Animated.View>
        </Animated.View>
      </Animated.View>
    </View>
  );
}

export default memo(SearchMorph);

const styles = StyleSheet.create({
  host: {
    bottom: 0,
    left: 0,
    position: "absolute",
    right: 0,
    top: 0,
    zIndex: 20,
  },
  cardLayer: {
    height: "100%",
    left: 0,
    position: "absolute",
    right: 0,
    top: 0,
  },
  card: {
    backgroundColor: CARD_BACKGROUND,
    minHeight: BAR_HEIGHT,
    position: "absolute",
    top: 0,
  },
  cardInner: {
    backgroundColor: CARD_BACKGROUND,
    overflow: "hidden",
  },
  contentHost: {
    left: 0,
    position: "absolute",
    right: 0,
  },
});
