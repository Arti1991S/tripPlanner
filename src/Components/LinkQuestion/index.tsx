import React from 'react';
import { ColorValue, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { FontWeight, Typography } from '../Typography';
import { COLORS } from '../../Screen/Theme/Colors';
import { styling } from '../../Screen/Theme/Styles/GlobalStyles';


type TLinkQuestionProps = {
  textContent?: string;
  linkText: string;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  primaryColorValue?: ColorValue;
  secondaryColorValue?: ColorValue;
  testingSuffix: string;
  linkTextWeight?: FontWeight;
};

export const LinkQuestion = ({
  textContent,
  linkText,
  style,
  onPress,
  primaryColorValue,
  testingSuffix,
  linkTextWeight,
  secondaryColorValue,
}: TLinkQuestionProps) => {
  const linkColor = secondaryColorValue || COLORS.MINT_950;
  const primaryColor = primaryColorValue || COLORS.MINT_950;
  return (
    <View style={[styling.componentMargin, styles.container, style]}>
      <Typography color={primaryColor}>{textContent}</Typography>
      <Typography
        weight={linkTextWeight || '400'}
        color={linkColor}
        onPress={onPress}
        testingSuffix={`${testingSuffix} Link Question Button`}
      >{` ${linkText}`}</Typography>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
  },
});
