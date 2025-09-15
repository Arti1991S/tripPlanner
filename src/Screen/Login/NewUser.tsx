import React from 'react';
import { StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { object } from 'yup';

import { FormBuilder } from '@/Components/FormBuilder';
import { Field, FieldTypes } from '@/Components/FormBuilder/types';
import { AuthScreen } from '@/Components/Screen/AuthScreen';
import { Spacer } from '@/Components/Spacer';
import { VALIDATION } from '@/Constants/Validation';
import { useFormRef } from '@/Hooks/useFormRef';
import { COLORS } from '../Theme/Colors';
import { LinkQuestion } from '../../Components/LinkQuestion';

const loginScheme = object({
  username: VALIDATION.stringRequired,
  password: VALIDATION.stringRequired,
});

type FormFields = {
  username: string;
  password: string;
  rememberMe: boolean;
};

export type LoginNewUserProps = {
  handleLogin(username: string, password: string, rememberMe: boolean): void;
  handleRegister(): void;
  handleForgotPassword(): void;
};

export const LoginNewUser = ({
  handleLogin,
  handleRegister,
  handleForgotPassword,
}: LoginNewUserProps) => {
  const formRef = useFormRef<FormFields>();

  const { t } = useTranslation();

  const handleLoginWithForm = (values: FormFields) => {
    handleLogin(values.username, values.password, values.rememberMe);
  };

  const formFields: Field[] = [
    {
      type: FieldTypes.BASE_INPUT,
      name: 'username',
      fieldProps: {
        label: t('registration.setupAccount.input.username'),
        placeholder: t('registration.setupAccount.placeholder.username'),
      },
    },
    {
      type: FieldTypes.BASE_INPUT,
      name: 'password',
      subtype: 'password',
      fieldProps: {
        label: t('registration.setupAccount.input.password'),
        placeholder: t('registration.setupAccount.placeholder.password'),
      },
      additionalComponent: LinkQuestion,
      additionalComponentProps: {
        linkText: t('login.linkQuestion.forgotPassword.linkText'),
        onPress: handleForgotPassword,
        style: styles.forgotStyle,
        secondaryColorValue: 'black',
        testingSuffix: 'Forgot Password',
      },
    },
    {
      type: FieldTypes.CHECKBOX,
      name: 'rememberMe',
      fieldProps: {
        label: t('login.rememberMe'),
      },
    },
  ];

  return (
    <AuthScreen
      header={{
        title: t('login.firstTime.title'),
        text: t('login.firstTime.text'),
      }}
    >
      <FormBuilder<FormFields>
        formRef={formRef}
        fields={formFields}
        buttonPosition="bottom"
        initialValues={{
          username: '',
          password: '',
          rememberMe: false,
        }}
        noTrimFields={['password']}
        onSubmit={handleLoginWithForm}
        submitButtonText={t('globals.continue')}
        validationSchema={loginScheme}
        submitButtonStyle={styles.submitButton}
      />
      <Spacer height={16} />
      <LinkQuestion
        textContent={t('openAccount.noAccount')}
        linkText={t('openAccount.title')}
        onPress={handleRegister}
        testingSuffix="Register"
        primaryColorValue={COLORS.NEUTRAL_250}
        secondaryColorValue={COLORS.MINT_PRIMARY}
        linkTextWeight="700"
      />
    </AuthScreen>
  );
};

const styles = StyleSheet.create({
  submitButton: {
    marginBottom: 0,
  },
  forgotStyle: {
    alignSelf: 'flex-start',
  },
});
