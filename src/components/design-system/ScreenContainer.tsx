import React from "react";
import { View, ScrollView } from "react-native";
import { tokens } from "../../theme/tokens";

export const ScreenContainer: React.FC<{
  children: React.ReactNode;
  scroll?: boolean;
  padded?: boolean;
}> = ({ children, scroll = true, padded = true }) => {
  const Pad = padded ? tokens.space.lg : 0;
  const Content = scroll ? ScrollView : View;

  return (
    <View style={{ flex: 1, backgroundColor: tokens.color.bg }}>
      <Content
        contentContainerStyle={scroll ? { padding: Pad } : undefined}
        style={!scroll ? { padding: Pad, flex: 1 } : undefined}
      >
        {children}
      </Content>
    </View>
  );
};
