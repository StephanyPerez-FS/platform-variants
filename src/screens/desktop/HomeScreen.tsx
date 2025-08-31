import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { ResponsiveLayout } from "../../components/responsive/ResponsiveLayout";
import Card from "../../components/design-system/Card";

export default function HomeScreen() {
  return (
    <ResponsiveLayout
      headerContent={
        <Text style={{ fontSize: 24, fontWeight: "800" }}>Desktop • Home</Text>
      }
      sidebarContent={
        <Card>
          <Text>Filters / Projects</Text>
        </Card>
      }
      maxWidth="xl"
    >
      <View style={styles.grid}>
        <Card>
          <Text>Today</Text>
        </Card>
        <Card>
          <Text>Upcoming</Text>
        </Card>
        <Card>
          <Text>Insights</Text>
        </Card>
      </View>
    </ResponsiveLayout>
  );
}
const styles = StyleSheet.create({
  grid: { gap: 16 },
});
