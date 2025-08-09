import { View } from 'react-native';
import { ThemedText } from './Themed';

export function TopNav({ title }: { title: string }) {
  return (
    <View style={{ paddingHorizontal: 16, paddingVertical: 12 }}>
      <ThemedText style={{ color: 'white', fontSize: 24, fontFamily: 'SpaceGrotesk_700Bold' }}>{title}</ThemedText>
    </View>
  );
}