import React from 'react';
import { ColorValue, StyleProp, StyleSheet, Text, TextProps, TextStyle } from 'react-native';
import { COLORS } from '../../Screen/Theme/Colors';
import { useScaling } from '../../Hooks/useScaling';


export type FontWeight =
  | '100' // Thin
  | '200' // ExtraLight
  | '300' // Light
  | '400' // Regular
  | '500' // Medium
  | '600' // SemiBold
  | '700' // Bold
  | '800'; // ExtraBold

export type TypographyProps = TextProps & {
  size?: number;
  weight?: FontWeight;
  italic?: boolean;
  uppercase?: boolean;
  capitalize?: boolean;
  color?: ColorValue;
  children?: string | Element | Element[] | React.ReactNode | React.ReactNode[];
  style?: StyleProp<TextStyle> | StyleProp<TextStyle>[];
  testingSuffix?: string;
};

export const Typography = ({
  size = 14,
  weight = '400',
  italic = false,
  uppercase,
  capitalize,
  children,
  color = COLORS.NEUTRAL_900,
  style = {},
  testingSuffix,
  ...restNativeProps
}: TypographyProps) => {
  const { scaleHorizontal } = useScaling();

  const getFontFamily = () => {
    // prettier-ignore
    switch (weight) {
      case '200': return `PlusJakartaSans-ExtraLight${italic ? 'Italic' : ''}`;
      case '300': return `PlusJakartaSans-Light${italic ? 'Italic' : ''}`;
      case '400': return italic ? 'PlusJakartaSans-Italic' : 'PlusJakartaSans-Regular';
      case '500': return `PlusJakartaSans-Medium${italic ? 'Italic' : ''}`;
      case '600': return `PlusJakartaSans-SemiBold${italic ? 'Italic' : ''}`;
      case '700': return `PlusJakartaSans-Bold${italic ? 'Italic' : ''}`;
      case '800': return `PlusJakartaSans-ExtraBold${italic ? 'Italic' : ''}`;
      default: return 'PlusJakartaSans-Regular';
    }
  };

  return (
    <Text
      style={[
        {
          fontSize: scaleHorizontal(size, { factor: 0.5, min: size * 0.8, max: size * 1.5 }),
          lineHeight: scaleHorizontal(size * 1.2 + 4, {
            factor: 0.5,
            min: size * 0.8,
            max: size * 1.5,
          }),
          fontFamily: getFontFamily(),
        },
        uppercase && styles.uppercase,
        capitalize && styles.capitalize,
        !!color && { color },
        style,
      ]}
      {...restNativeProps}
      testID={testingSuffix}
      accessibilityLabel={testingSuffix}
    >
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  uppercase: {
    textTransform: 'uppercase',
  },
  capitalize: {
    textTransform: 'capitalize',
  },
});
