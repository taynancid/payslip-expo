import { ThemedText } from "@/components/themed-text";
import { useAppSelector } from "@/store/hooks";
import { Payslip } from "@/store/payslipsSlice";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { DateTime } from "luxon";
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

export default function PayslipListScreen() {
  const payslips = useAppSelector((state) => state.payslips.list);
  const router = useRouter();

  const renderItem = ({ item }: { item: Payslip }) => {
    const fromDate = DateTime.fromISO(item.fromDate).toFormat("MM-dd-yyyy");
    const toDate = DateTime.fromISO(item.toDate).toFormat("MM-dd-yyyy");

    return (
      <Pressable
        style={styles.payslipItem}
        onPress={() => router.push(`/payslips/${item.id}`)}
      >
        <>
          <View style={styles.payslipInfo}>
            <ThemedText type="defaultSemiBold">{item.title}</ThemedText>
            <ThemedText style={styles.dateRange}>
              {fromDate} - {toDate}
            </ThemedText>
          </View>
          <View style={styles.arrowContainer}>
            <Ionicons name="chevron-forward" size={24} color="#ccc" />
          </View>
        </>
      </Pressable>
    );
  };

  return (
    <ScrollView style={styles.listContainer}>
      <FlatList
        data={payslips}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        scrollEnabled={false} // Since it's inside ParallaxScrollView
        contentContainerStyle={styles.listContainer}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  listContainer: {
    paddingBottom: 20,
    backgroundColor: "#fff",
  },
  payslipItem: {
    flexDirection: "row",
    paddingVertical: 16,
    paddingHorizontal: 16,
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    marginHorizontal: 10,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  payslipInfo: {},
  arrowContainer: {
    alignItems: "center",
    justifyContent: "center",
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
