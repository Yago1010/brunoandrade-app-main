import React from "react";
import { View, Text, StyleSheet } from "react-native";

export const GamesScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Games Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000000",
  },
  text: {
    fontSize: 24,
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});

