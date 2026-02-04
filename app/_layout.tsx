import { store } from "@/store/store";
import { Stack, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, Text } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Provider } from "react-redux";

export default function RootLayout() {
  const router = useRouter();

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1 }}>
          <Stack
            screenOptions={{
              headerShadowVisible: false,
              headerTitleAlign: "center",
            }}
          >
            <Stack.Screen
              name="payslips/index"
              options={{ title: "Payslips" }}
            />
            <Stack.Screen
              name="payslips/[id]/index"
              options={{
                title: "Detail",
                headerLeft: () => (
                  <Pressable onPress={() => router.back()}>
                    <Text style={{ color: "blue" }}>Back</Text>
                  </Pressable>
                ),
              }}
            />
          </Stack>
        </SafeAreaView>
      </SafeAreaProvider>
      <StatusBar style="auto" />
    </Provider>
  );
}
