import React from "react";
import { View, Text, Button } from "react-native";

export default function ConfirmationScreen({ route, navigation }) {
  const { values } = route.params || {};
  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>Confirmation</Text>
      {values && Object.entries(values).map(([k, v]) => (
        <Text key={k}>{k}: {String(v)}</Text>
      ))}
      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}