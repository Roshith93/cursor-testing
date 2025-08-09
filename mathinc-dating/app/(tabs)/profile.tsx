import { ThemedText, ThemedView } from '../../components/Themed';

export default function ProfileScreen() {
  return (
    <ThemedView className="flex-1 items-center justify-center">
      <ThemedText className="text-white text-3xl mb-2">Your Profile</ThemedText>
      <ThemedText className="text-white/80">Customize your math vibe soon.</ThemedText>
    </ThemedView>
  );
}