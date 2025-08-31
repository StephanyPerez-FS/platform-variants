import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { ResponsiveLayout } from "../../components/responsive/ResponsiveLayout";
import Card from "../../components/design-system/Card";
import Button from "../../components/design-system/Button";
import { tokens } from "../../theme/tokens";

export default function HomeScreen() {
  return (
    <ResponsiveLayout
      headerContent={
        <Text style={{ fontSize: 22, fontWeight: "700" }}>Tablet • Home</Text>
      }
      sidebarContent={
        <View style={{ padding: tokens.spacing.md }}>
          <Button title="New Task" onPress={() => {}} />
        </View>
      }
    >
      <View style={styles.row}>
        <Card>
          <Text style={styles.h}>Today</Text>
        </Card>
        <Card>
          <Text style={styles.h}>Upcoming</Text>
        </Card>
      </View>
      <Card>
        <Text style={styles.h}>Pinned</Text>
      </Card>
    </ResponsiveLayout>
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 16 },
  h: { fontWeight: "600" },
});
