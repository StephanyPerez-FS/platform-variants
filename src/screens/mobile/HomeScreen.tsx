import React from "react";
import { View, Text } from "react-native";
import { ResponsiveLayout } from "../../components/responsive/ResponsiveLayout";
import Card from "../../components/design-system/Card";
import Button from "../../components/design-system/Button";

export default function HomeScreen() {
  return (
    <ResponsiveLayout
      headerContent={
        <Text style={{ fontSize: 20, fontWeight: "600" }}>Mobile • Home</Text>
      }
    >
      <Card>
        <Text style={{ fontWeight: "600", marginBottom: 8 }}>
          Welcome back 👋
        </Text>
        <Button title="New Task" onPress={() => {}} />
      </Card>
    </ResponsiveLayout>
  );
}
