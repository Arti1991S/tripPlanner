import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { IMAGES } from '../Theme/Images';
import { OnboardingSlide } from './types';
import { OnboardingCarousel } from '../../Components/Carousels/OnboardingCarousel';

export const Onboarding = () => {
  const { t } = useTranslation();

  const [activeSlideIdx, setActiveSlideIdx] = useState(0);


  const slides: OnboardingSlide[] = [
    {
      order: 1,
      title: t('onboarding.screen1.title'),
      text: t('onboarding.screen1.text'),
      image: IMAGES.ONBOARDING1,
    },
    {
      order: 2,
      title: t('onboarding.screen2.title'),
      text: t('onboarding.screen2.text'),
      image: IMAGES.ONBOARDING2,
    },
  ];

  return (
    <OnboardingCarousel
      slides={slides}
      activeSlideIdx={activeSlideIdx}
      setActiveSlideIdx={setActiveSlideIdx}
    />
  );
};
