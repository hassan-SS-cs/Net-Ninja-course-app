import { TextInput, useColorScheme } from "react-native";
import React from "react";
import { Colors } from "../constants/Colors";
const ThemedTextInput = ({ style, ...props }) => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme] ?? Colors.light;

  return (
    <TextInput
      style={[
        style,
        {
          backgroundColor: theme.uiBackground,
          color: theme.text,
          padding: 8,
          borderRadius: 8,
          marginVertical: 10,
        },
      ]}
      {...props}
      placeholder={props.placeholder}
      placeholderTextColor={props.placeholderTextColor}
    />
  );
};

export default ThemedTextInput;
