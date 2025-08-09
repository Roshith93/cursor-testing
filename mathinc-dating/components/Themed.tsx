import { PropsWithChildren } from 'react';
import { Text, View, TextProps, ViewProps } from 'react-native';
import { styled } from 'nativewind';

const SView = styled(View);
const SText = styled(Text);

export function ThemedView(props: PropsWithChildren<ViewProps> & { className?: string }) {
  return <SView {...props} />;
}

export function ThemedText(props: PropsWithChildren<TextProps> & { className?: string }) {
  return <SText {...props} style={[{ fontFamily: 'SpaceGrotesk_500Medium' }, props.style]} />;
}