const ICON_SCALE = 24;

export const GLOBALS = {
  ANDROID_ELEVATION: 4,
  APP_VERSION: '1',
  ICON_SCALE,
  ICON_SIZE: {
    width: ICON_SCALE,
    height: ICON_SCALE,
  },
  OPACITY_ACTIVE: 0.7,
  OPACITY_DISABLED: 0.4,
  OTP_TIMEOUT: 50,
  PIN_LENGTH: 4,
  PASSWORD_LENGTH: 6,
  OTP_LENGTH: 5,
  SCREEN_PADDING: 16,
  INSTITUTION_CD: '065',
  USE_MOCK_REQUESTS: false,
  MOCK_REQUESTS_DELAY_MS: 500,
  MINT_BANK_CODE: '090763',
};

export const frequencyOptions = [
  { name: 'One-time' },
  { name: 'Weekly' },
  { name: 'Bi-weekly' },
  { name: 'Monthly' },
];

export const securityQuestions = [
  { label: 'What is your mother’s maiden name?' },
  { label: 'What is the name of your first pet?' },
  { label: 'What is the name of your secondary school?' },
  { label: 'Where were you born?' },
  { label: 'What was the color of your first car?' },
  { label: 'What was the brand of your first car?' },
  { label: 'Who is your best friend?' },
  { label: 'What is your nickname?' },
];

export type QuestionOption = {
  label: string;
};
