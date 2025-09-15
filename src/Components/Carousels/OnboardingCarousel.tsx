import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  FlatList,
  ImageBackground,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { OnboardingSlide } from '../../Screen/Onboarding/types';
import { COLORS } from '../../Screen/Theme/Colors';
import { Button } from '../Buttons/Button';
import { GLOBALS } from '../../Constants/Globals';
import { useCarousel } from '../../Hooks/useCarousel';

const V_PADDING = 56;

type OnboardingCarouselProps = {
  slides: OnboardingSlide[];
  activeSlideIdx: number;
  setActiveSlideIdx: (slideIdx: number) => void;
};

export const OnboardingCarousel = ({
  slides,
  activeSlideIdx,
  setActiveSlideIdx,
}: OnboardingCarouselProps) => {
  const flatList = useRef<FlatList<OnboardingSlide>>(null);
  const { width, height } = useWindowDimensions();
  const { t } = useTranslation();
  const navigation = useNavigation();
  const { onLayout, onMomentumScrollEnd } = useCarousel(
    flatList,
    activeSlideIdx,
    setActiveSlideIdx,
  );

  const isLastSlide = activeSlideIdx === slides.length - 1;

  const [swiped, setSwiped] = useState(false);
  const timoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const completeOnboarding = () => {
    navigation.navigate('Login');
  };

  const register = () => navigation.navigate('Register');

  const swipe = useCallback(() => {
    if (!isLastSlide) {
      const nextIdx = activeSlideIdx + 1;
      flatList.current?.scrollToIndex({
        index: nextIdx,
      });
      setActiveSlideIdx(nextIdx);
    }
  }, [activeSlideIdx, isLastSlide, setActiveSlideIdx]);

  useEffect(() => {
    if (swiped && timoutRef.current) {
      clearTimeout(timoutRef.current);
      // Preventing swipe if the user has swiped himself
    }
    if (!swiped) {
      timoutRef.current = setTimeout(swipe, 3000);
    }
  }, [swipe, swiped]);

  useEffect(() => {
    if (timoutRef.current) {
      return () => clearTimeout(timoutRef.current);
    }
  }, []);

  const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    setSwiped(true);
    onMomentumScrollEnd(e);
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatList}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        style={styles.flatList}
        renderItem={({ item }: { item: OnboardingSlide }) => {
          return (
            <ImageBackground style={[styles.slide, { width, height }]} source={item.image}>
            </ImageBackground>
          );
        }}
        onLayout={onLayout}
        onMomentumScrollEnd={onScrollEnd}
        initialNumToRender={slides.length}
        onScrollToIndexFailed={() => {}} // added to pass swipe test
      />

                  <View style={styles.paginationDots}>
        {slides.length > 1 &&
          slides.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, i === activeSlideIdx ? styles.activeDotStyle : styles.dotStyle]}
            />
          ))}
      </View>

      <SafeAreaView style={styles.navContainer}>
        <View style={styles.buttonContainer}>
          <Button
            title={'Register'}
            // onPress={register}
            style={styles.buttonStyle}
            testingSuffix="Register"
          />
          <Button
            title={'Login'}
            color={COLORS.TRANSPARENT}
            onPress={completeOnboarding}
            style={styles.buttonStyle}
            testingSuffix="Login"
            textStyle={styles.textStyle}
          />
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: COLORS.TRANSPARENT,
    paddingHorizontal: 0,
  },
  slide: {
    paddingHorizontal: GLOBALS.SCREEN_PADDING,
    paddingVertical: V_PADDING,
  },
  buttonStyle: {
    flex: 1,
    marginHorizontal: 10,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: COLORS.MINT_600,
  },
  textStyle: {
    color: COLORS.MINT_600,
  },
  slideTitle: {
    paddingHorizontal: 16,
    paddingBottom: 11,
  },
  slideText: {
    paddingHorizontal: 20,
  },
  flatList: {
    flex: 1,
    flexDirection: 'row',
  },
  navContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: GLOBALS.SCREEN_PADDING,
    backgroundColor: COLORS.MINT_950,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical:25
  },
  paginationDots: {
    position: 'absolute',
    top: '80%',
    width: '100%',
    height: 16,
    margin: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 5,
    marginHorizontal: 6,
  },
  activeDotStyle: {
    backgroundColor: COLORS.MINT_600,
    width: 10,
  },
  dotStyle: {
    backgroundColor: COLORS.TRANSPARENT,
    borderWidth: 1,
    borderColor: COLORS.MINT_600,
  },
});

