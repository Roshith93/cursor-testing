import { View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export function LikeDislikeButtons({ onLike, onDislike, onSuperLike }: { onLike: () => void; onDislike: () => void; onSuperLike: () => void }) {
  return (
    <View
      style={{
        position: 'absolute',
        bottom: 28,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        alignItems: 'center',
      }}
    >
      <Pressable
        onPress={onDislike}
        style={{ height: 64, width: 64, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.08)', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,63,209,0.5)' }}
      >
        <Ionicons name="close" size={28} color="#ff3fd1" />
      </Pressable>
      <Pressable
        onPress={onSuperLike}
        style={{ height: 72, width: 72, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.12)', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(61,255,255,0.6)' }}
      >
        <Ionicons name="sparkles" size={30} color="#3dffff" />
      </Pressable>
      <Pressable
        onPress={onLike}
        style={{ height: 64, width: 64, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.08)', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(186,255,63,0.5)' }}
      >
        <Ionicons name="heart" size={28} color="#baff3f" />
      </Pressable>
    </View>
  );
}