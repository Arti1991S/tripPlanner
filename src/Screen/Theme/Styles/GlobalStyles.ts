import { Platform, StyleSheet } from 'react-native';
import { layouts } from './Layout';
import { fontAlignments } from './Fonts';
import { COLORS } from '../Colors';
import { GLOBALS } from '../../../Constants/Globals';


export const styling = StyleSheet.create({
  ...layouts,
  ...fontAlignments,
  componentMargin: {
    marginBottom: 24,
  },
  borderRadius: {
    borderRadius: 6,
  },
  spaceBetween: {
    justifyContent: 'space-between',
  },
  transparentStyle: {
    backgroundColor: COLORS.TRANSPARENT,
  },
  toastStyle: {
    position: 'absolute',
    bottom: 24,
    alignSelf: 'center',
    width: '90%',
    zIndex: 999,
    // width: '100%',
    backgroundColor: COLORS.GREY_200,
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: COLORS.NEUTRAL_400,
    shadowOffset: {
      height: 2,
      width: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  shadow: {
    ...Platform.select({
      ios: {
        borderWidth: 1,
        borderColor: COLORS.NEUTRAL_100,
        shadowColor: COLORS.NEUTRAL_400,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
      },
      android: {
        elevation: GLOBALS.ANDROID_ELEVATION,
      },
    }),
  },
});
