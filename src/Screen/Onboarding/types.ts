import { ImageSourcePropType } from 'react-native';

export type OnboardingSlide = {
  order: number;
  title: string;
  text: string;
  image: ImageSourcePropType;
};
