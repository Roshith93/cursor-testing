import { View, Dimensions } from 'react-native';
import Swiper from 'react-native-deck-swiper';
import { useRef, useState } from 'react';
import { ThemedView } from '../../components/Themed';
import { ProfileCard, Profile } from '../../components/ProfileCard';
import { LikeDislikeButtons } from '../../components/LikeDislikeButtons';
import { TopNav } from '../../components/TopNav';

const { width } = Dimensions.get('window');

const demoProfiles: Profile[] = [
  {
    id: '1',
    name: 'Ada, 24',
    tagline: 'I like my dates like my functions: pure and well-defined',
    interests: ['Proof parties', 'LinAlg memes', 'Cold brew'],
    image: 'https://images.unsplash.com/photo-1554151228-14d9def656e4',
    vibe: 'violet',
  },
  {
    id: '2',
    name: 'Ravi, 22',
    tagline: 'Let’s find our common factors and multiply the fun',
    interests: ['Graph theory', 'Bouldering', 'Pho'],
    image: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12',
    vibe: 'pink',
  },
  {
    id: '3',
    name: 'Sana, 23',
    tagline: 'I only date in O(1) time',
    interests: ['Topology walks', 'Indie R&B', 'Matcha'],
    image: 'https://images.unsplash.com/photo-1550525811-e5869dd03032',
    vibe: 'lime',
  },
];

export default function ExploreScreen() {
  const swiperRef = useRef<Swiper<Profile>>(null);
  const [index, setIndex] = useState(0);

  return (
    <ThemedView className="flex-1">
      <TopNav title="mathinc" />
      <View style={{ flex: 1, paddingHorizontal: 16, paddingTop: 8 }}>
        <Swiper
          ref={swiperRef}
          cards={demoProfiles}
          cardIndex={index}
          renderCard={(card) => (card ? <ProfileCard profile={card} /> : null)}
          onSwiped={() => setIndex((i) => i + 1)}
          onSwipedAll={() => setIndex(0)}
          stackSize={2}
          backgroundColor="transparent"
          cardVerticalMargin={24}
          cardHorizontalMargin={0}
          stackSeparation={14}
          animateOverlayLabelsOpacity
          overlayLabels={{
            left: {
              element: <View />,
            },
            right: {
              element: <View />,
            },
          }}
          containerStyle={{ flex: 1 }}
          cardStyle={{ width: width - 32 }}
        />
      </View>
      <LikeDislikeButtons
        onDislike={() => swiperRef.current?.swipeLeft()}
        onSuperLike={() => swiperRef.current?.swipeTop()}
        onLike={() => swiperRef.current?.swipeRight()}
      />
    </ThemedView>
  );
}