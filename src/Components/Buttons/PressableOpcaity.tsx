import React from 'react';
import { Pressable, PressableProps, ViewStyle } from 'react-native';
import { debounce } from 'lodash';
import { GLOBALS } from '../../Constants/Globals';

export type PressableOpacityProps = PressableProps & {
  testingSuffix: string;
  debounceWait?: number;
  activeOpacity?: number;
  children?: React.ReactNode;
};

export const PressableOpacity = ({
  children,
  disabled,
  style,
  onPress,
  debounceWait = 500,
  activeOpacity = GLOBALS.OPACITY_ACTIVE,
  testingSuffix,
  ...props
}: PressableOpacityProps) => {
  const debounceOnPress = debounce((e) => onPress?.(e), debounceWait, {
    leading: true,
    trailing: false,
  });

  return (
    <Pressable
      style={({ pressed }) => [
        { opacity: pressed ? activeOpacity : 1 },
        !!disabled && { opacity: GLOBALS.OPACITY_DISABLED },
        style as ViewStyle,
      ]}
      hitSlop={5}
      disabled={disabled}
      onPress={debounceOnPress}
      {...props}
      testID={testingSuffix}
      accessibilityLabel={testingSuffix}
    >
      {children}
    </Pressable>
  );
};
