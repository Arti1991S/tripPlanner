import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AuthStackNavigator } from './AuthStackNavigator';
import { RootStackParamList } from './types';
import { navigationRef } from './Root';
import { COLORS } from '../Screen/Theme/Colors';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootStackNavigator = () => {
  return (
    <>
      {/* <StatusBar barStyle="dark-content" backgroundColor={COLORS.TRANSPARENT} translucent /> */}
      <NavigationContainer ref={navigationRef}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Auth" component={AuthStackNavigator} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
};
