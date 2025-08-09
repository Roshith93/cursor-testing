import { ImageBackground, View, Image, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedText } from './Themed';
import { MotiView } from 'moti';

export type Profile = {
  id: string;
  name: string;
  tagline: string;
  interests: string[];
  image: string;
  vibe: 'violet' | 'pink' | 'lime' | 'blue' | string;
};

const vibeToGradient: Record<string, string[]> = {
  violet: ['#8b5cf6', '#1f6aff'],
  pink: ['#ff3fd1', '#8b5cf6'],
  lime: ['#baff3f', '#1f6aff'],
  blue: ['#3dffff', '#1f6aff'],
};

export function ProfileCard({ profile }: { profile: Profile }) {
  const grad = vibeToGradient[profile.vibe] ?? vibeToGradient.violet;

  return (
    <MotiView
      from={{ opacity: 0, translateY: 16 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 350 }}
      style={{ borderRadius: 24, overflow: 'hidden' }}
    >
      <ImageBackground
        source={{ uri: profile.image }}
        style={{ height: 520, borderRadius: 24, overflow: 'hidden', backgroundColor: '#0b0f1a' }}
        imageStyle={{ resizeMode: 'cover' }}
      >
        <LinearGradient
          colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.7)']}
          style={{ flex: 1, justifyContent: 'flex-end', padding: 16 }}
        >
          <View style={{ marginBottom: 8 }}>
            <ThemedText style={{ color: 'white', fontSize: 28, fontFamily: 'SpaceGrotesk_700Bold' }}>{profile.name}</ThemedText>
            <ThemedText style={{ color: 'rgba(255,255,255,0.85)', marginTop: 4 }}>{profile.tagline}</ThemedText>
          </View>
          <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
            {profile.interests.map((chip) => (
              <LinearGradient
                key={chip}
                colors={grad}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{ paddingVertical: 6, paddingHorizontal: 12, borderRadius: 999 }}
              >
                <ThemedText style={{ color: 'white', fontFamily: 'SpaceGrotesk_600SemiBold' }}>{chip}</ThemedText>
              </LinearGradient>
            ))}
          </View>
        </LinearGradient>
      </ImageBackground>
    </MotiView>
  );
}