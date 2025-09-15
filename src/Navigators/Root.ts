import { CommonActions, NavigationContainerRef } from "@react-navigation/native";
import React from "react";
import { RootStackParamList } from "./types";

export const navigationRef = React.createRef<NavigationContainerRef<RootStackParamList>>();

export function navigateAndSimpleReset(name: string, index = 0) {
  navigationRef.current?.dispatch(
    CommonActions.reset({
      index,
      routes: [{ name }],
    }),
  );
}