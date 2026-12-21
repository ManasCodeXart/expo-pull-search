# expo-pull-search

A search bar for Expo that expands from a pill into a rounded search panel — on focus or by pulling down at the top of the scroll view — driven by one Reanimated progress value.

<img width="1080" height="608" alt="km_20261221_1440p_60f_20261221_153005-ezgif com-video-to-gif-converter" src="https://github.com/user-attachments/assets/011bf926-771f-45d5-8c04-88a081188646" />


## Features

- 🔍 **Morphing search bar** — one `openProgress` shared value drives width, height, radius, shadow handoff, and blur opacity.
- 👆 **Pull-to-open gesture** — dragging down from scroll top drives the same open progress; releasing past 65% opens the panel.
- ↩️ **Spring-back** — releasing below 65% animates progress back to 0 with `MORPH_PULL_SPRING`.
- ⏱️ **Interruptible timing** — open and close durations scale with the remaining progress, with a 120 ms floor.
- ✨ **Content reveal** — the suggestion layer fades in between 14% and 90% of the morph, with a spring-settled scale.
- 📐 **Measured panel height** — expanded height is measured from the rendered content via `onLayout`, not hardcoded.
- 🔒 **Back to close** — Android hardware back closes the panel while open; the blur and dim scrim fade with progress.

## Installation

```bash
git clone https://github.com/ManasCodeXart/expo-pull-search.git
cd expo-pull-search
npm install
```

> Android blur uses `blurMethod="dimezisBlurViewSdk31Plus"`, which requires Android 12 (API 31) or newer.

## Usage

```tsx
import { useState } from "react";
import { View } from "react-native";
import SearchMorph from "@/components/SearchMorph";

export default function Screen() {
  const [open, setOpen] = useState(false);
  return (
    <View style={{ flex: 1 }}>
      <SearchMorph
        anchorTop={80}
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
      />
    </View>
  );
}
```

The component renders in an absolute overlay and must sit inside `GestureHandlerRootView` (already set up in `src/app/_layout.tsx`). The pull gesture is wired by the host screen, which passes `pullActive`, `pullProgress`, and `scrollOffsetY` shared values — see `src/app/index.tsx`.

## Customizing

| What | Where |
|---|---|
| Suggestion data (static, unfiltered) | `src/constants/mockSearchResults.ts` |
| Sizes & morph dimensions | `src/constants/scaling.ts` |
| Timings, easings, springs | `src/constants/constants.ts` |
| Colors, radii, shadows, blur | `src/constants/searchMorph.ts` |
| Pull threshold & pull distance | `src/app/index.tsx` (`COMMIT_PROGRESS`, `PULL_RAW_MAX`) |

## Stack

Expo SDK 58 · React Native 0.88 · Reanimated 4.7 · TypeScript 6.0
