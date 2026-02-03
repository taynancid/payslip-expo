import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useAppSelector } from "@/store/hooks";
import { Payslip } from "@/store/payslipsSlice";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList, StyleSheet, TouchableOpacity } from "react-native";

export default function PayslipListScreen() {
  const payslips = useAppSelector((state) => state.payslips.list);
  const router = useRouter();

  const renderItem = ({ item }: { item: Payslip }) => {
    const fromDate = new Date(item.fromDate).toLocaleDateString();
    const toDate = new Date(item.toDate).toLocaleDateString();

    return (
      <TouchableOpacity
        style={styles.payslipItem}
        onPress={() => router.push(`/payslips/${item.id}`)}
      >
        <ThemedView style={styles.payslipInfo}>
          <ThemedText type="defaultSemiBold">Payslip Period</ThemedText>
          <ThemedText style={styles.dateRange}>
            {fromDate} - {toDate}
          </ThemedText>
        </ThemedView>
        <Ionicons name="chevron-forward" size={24} color="#ccc" />
      </TouchableOpacity>
    );
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Your Payslips</ThemedText>
      </ThemedView>

      <FlatList
        data={payslips}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        scrollEnabled={false} // Since it's inside ParallaxScrollView
        contentContainerStyle={styles.listContainer}
        ItemSeparatorComponent={() => <ThemedView style={styles.separator} />}
      />
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginVertical: 16,
  },
  listContainer: {
    paddingBottom: 20,
  },
  payslipItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    paddingHorizontal: 8,
  },
  payslipInfo: {
    flex: 1,
  },
  dateRange: {
    opacity: 0.7,
    marginTop: 4,
  },
  separator: {
    height: 1,
    backgroundColor: "#333",
    opacity: 0.1,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
