import React from 'react';
import { ColorValue, StyleProp, StyleSheet, TextStyle, View, ViewStyle } from 'react-native';


import { COLORS } from '../../Screen/Theme/Colors';
import { GLOBALS } from '../../Constants/Globals';
import { Typography } from '../Typography';
import { Spacer } from '../Spacer';
import { styling } from '../../Screen/Theme/Styles/GlobalStyles';
import { PressableOpacity, PressableOpacityProps } from './PressableOpcaity';

export type ButtonProps = PressableOpacityProps & {
  title?: string;
  color?: ColorValue;
  outline?: boolean;
  small?: boolean;
  round?: boolean;
  icon?: React.ReactNode;
  buttonStyle?: StyleProp<ViewStyle>;
  buttonContainerStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  textColor?: string;
};

export const Button = ({
  title,
  color,
  children,
  disabled = false,
  outline = false,
  small = false,
  round = false,
  icon,
  style,
  buttonStyle,
  buttonContainerStyle,
  textStyle,
  testingSuffix,
  textColor,
  ...props
}: ButtonProps) => {
  const buttonText = title || (typeof children === 'string' ? children : '');

  const buttonContainerStyles = StyleSheet.flatten([
    styles.buttonContainer,
    small && { alignItems: 'center' },
    style,
  ]);

  const buttonStyles = StyleSheet.flatten([
    styles.button,
    { backgroundColor: color ? color : COLORS.MINT_600 },
    disabled && { opacity: GLOBALS.OPACITY_ACTIVE },
    outline && { ...styles.outline, borderColor: color ? color : COLORS.MINT_950 },
    round && styles.round,
    buttonStyle,
  ]);

  const buttonContentStyles = StyleSheet.flatten([styles.buttonContent, buttonContainerStyle]);

  const textStyles = StyleSheet.flatten([
    styles.defaultTextStyle,
    { color: textColor ?? COLORS.MINT_950 },
    textStyle,
  ]);

  return (
    <View style={buttonContainerStyles as ViewStyle}>
      <PressableOpacity
        disabled={disabled}
        style={buttonStyles as ViewStyle}
        {...props}
        testingSuffix={`${testingSuffix} Button`}
      >
        <View style={buttonContentStyles}>
          {icon && icon}
          {icon && children && <Spacer width={8} />}
          {buttonText ? (
            <Typography weight="600" style={textStyles} numberOfLines={1}>
              {buttonText}
            </Typography>
          ) : (
            <>{children}</>
          )}
        </View>
      </PressableOpacity>
    </View>
  );
};

const MIN_SIZE = 44;

const styles = StyleSheet.create({
  buttonContainer: {
    justifyContent: 'center',
    marginBottom: 24,
  },
  button: {
    ...styling.borderRadius,
    justifyContent: 'center',
    minHeight: MIN_SIZE,
    padding: 8,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  defaultTextStyle: {
    flexShrink: 1,
  },
  outline: {
    backgroundColor: COLORS.TRANSPARENT,
    borderWidth: 1,
  },
  round: {
    borderRadius: MIN_SIZE,
    minWidth: MIN_SIZE,
  },
});
