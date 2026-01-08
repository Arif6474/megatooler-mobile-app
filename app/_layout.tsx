import "../global.css";
import { Stack } from "expo-router";
import { View } from "react-native";

export default function RootLayout() {
    return (
        <View className="flex-1 bg-background">
            <Stack
                screenOptions={{
                    headerStyle: {
                        backgroundColor: "#ffffff", // Fallback or use a constant if needed
                    },
                    headerTintColor: "#1a1a1a",
                    contentStyle: {
                        backgroundColor: "#ffffff",
                    },
                    headerShadowVisible: false,
                }}
            >
                <Stack.Screen name="index" options={{ title: "Megatooler" }} />
            </Stack>
        </View>
    );
}
