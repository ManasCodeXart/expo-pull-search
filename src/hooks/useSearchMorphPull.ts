import {
  useAnimatedReaction,
  type SharedValue,
} from "react-native-reanimated";

type UseSearchMorphPullOptions = {
  openProgress: SharedValue<number>;
  pullActive?: SharedValue<boolean>;
  pullProgress?: SharedValue<number>;
};

function applyPullProgress(
  openProgress: SharedValue<number>,
  progress: number,
) {
  "worklet";
  openProgress.value = Math.min(Math.max(progress, 0), 1);
}

function useSearchMorphPull({
  openProgress,
  pullActive,
  pullProgress,
}: UseSearchMorphPullOptions) {
  useAnimatedReaction(
    () => (pullActive?.value ? (pullProgress?.value ?? 0) : -1),
    (progress) => {
      if (progress < 0) return;
      applyPullProgress(openProgress, progress);
    },
  );
}

export { useSearchMorphPull };
