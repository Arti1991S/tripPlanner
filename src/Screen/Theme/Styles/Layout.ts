import { StyleSheet } from 'react-native';

/** @deprecated */
export const layouts = StyleSheet.create({
  /* Column Layouts */
  /** @deprecated */
  column: {
    flexDirection: 'column',
  },
  /** @deprecated */
  columnReverse: {
    flexDirection: 'column-reverse',
  },
  /** @deprecated */
  colCenter: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  /** @deprecated */
  colVCenter: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  /** @deprecated */
  colHCenter: {
    flexDirection: 'column',
    justifyContent: 'center',
  },
  /* Row Layouts */
  /** @deprecated */
  row: {
    flexDirection: 'row',
  },
  /** @deprecated */
  rowReverse: {
    flexDirection: 'row-reverse',
  },
  /** @deprecated */
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  /** @deprecated */
  rowVCenter: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  /** @deprecated */
  rowVEnd: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  /** @deprecated */
  rowHCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  /* Default Layouts */
  /** @deprecated */
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  /** @deprecated */
  alignItemsCenter: {
    alignItems: 'center',
  },
  /** @deprecated */
  alignItemsStart: {
    alignItems: 'flex-start',
  },
  /** @deprecated */
  alignItemsEnd: {
    alignItems: 'flex-end',
  },
  /** @deprecated */
  alignItemsStretch: {
    alignItems: 'stretch',
  },
  /** @deprecated */
  alignSelfStart: {
    alignSelf: 'flex-start',
  },
  /** @deprecated */
  alignSelfEnd: {
    alignSelf: 'flex-end',
  },
  /** @deprecated */
  alignSelfCenter: {
    alignSelf: 'center',
  },
  /** @deprecated */
  justifyContentCenter: {
    justifyContent: 'center',
  },
  /** @deprecated */
  justifyContentAround: {
    justifyContent: 'space-around',
  },
  /** @deprecated */
  justifyContentBetween: {
    justifyContent: 'space-between',
  },
  /** @deprecated */
  scrollSpaceAround: {
    flexGrow: 1,
    justifyContent: 'space-around',
  },
  /** @deprecated */
  scrollSpaceBetween: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  /** @deprecated */
  selfStretch: {
    alignSelf: 'stretch',
  },
  /* Sizes Layouts */
  /** @deprecated */
  fill: {
    flex: 1,
  },
  /** @deprecated */
  flexGrow: {
    flexGrow: 1,
  },
  /** @deprecated */
  fullSize: {
    height: '100%',
    width: '100%',
  },
  /** @deprecated */
  fullWidth: {
    width: '100%',
  },
  /** @deprecated */
  fullHeight: {
    height: '100%',
  },
  /* Operation Layout */
  /** @deprecated */
  mirror: {
    transform: [{ scaleX: -1 }],
  },
  /** @deprecated */
  rotate90: {
    transform: [{ rotate: '90deg' }],
  },
  /** @deprecated */
  rotate90Inverse: {
    transform: [{ rotate: '-90deg' }],
  },
  /* Position */
  /** @deprecated */
  relative: {
    position: 'relative',
  },
  /** @deprecated */
  absolute: {
    position: 'absolute',
  },
  /** @deprecated */
  absoluteFill: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
});
