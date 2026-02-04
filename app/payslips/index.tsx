import { SearchBar } from "@/components/search-bar";
import { SortModal } from "@/components/sort-modal";
import { ThemedText } from "@/components/themed-text";
import { useThemeColor } from "@/hooks/use-theme-color";
import { useAppSelector } from "@/store/hooks";
import { Payslip } from "@/store/payslipsSlice";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { DateTime } from "luxon";
import { useMemo, useState } from "react";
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
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [isModalVisible, setIsModalVisible] = useState(false);

  const tintColor = useThemeColor({}, "tint");
  const backgroundColor = useThemeColor({}, "background");

  const filteredAndSortedPayslips = useMemo(() => {
    let result = [...payslips];

    if (searchQuery) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    result.sort((a, b) => {
      const dateA = DateTime.fromISO(a.fromDate).toMillis();
      const dateB = DateTime.fromISO(b.fromDate).toMillis();
      return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
    });

    return result;
  }, [payslips, searchQuery, sortOrder]);

  const selectSortOrder = (order: "asc" | "desc") => {
    setSortOrder(order);
    setIsModalVisible(false);
  };

  const renderItem = ({ item }: { item: Payslip }) => {
    const fromDate = DateTime.fromISO(item.fromDate).toFormat("MM/dd/yyyy");
    const toDate = DateTime.fromISO(item.toDate).toFormat("MM/dd/yyyy");

    return (
      <Pressable
        style={styles.payslipItem}
        onPress={() => router.push(`/payslips/${item.id}`)}
      >
        <View style={styles.payslipInfo}>
          <ThemedText type="defaultSemiBold">{item.title}</ThemedText>
          <ThemedText style={styles.dateRange}>
            {fromDate} - {toDate}
          </ThemedText>
        </View>
        <View style={styles.arrowContainer}>
          <Ionicons name="chevron-forward" size={24} color="#ccc" />
        </View>
      </Pressable>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            onClear={() => setSearchQuery("")}
          />
        </View>
        <Pressable
          style={styles.funnelButton}
          onPress={() => setIsModalVisible(true)}
        >
          <Ionicons name="funnel-outline" size={22} color={tintColor} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.listScrollContent}>
        <FlatList
          data={filteredAndSortedPayslips}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          scrollEnabled={false}
          contentContainerStyle={styles.flatListContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <ThemedText style={styles.emptyText}>
                No payslips found
              </ThemedText>
            </View>
          }
        />
      </ScrollView>

      <SortModal
        isVisible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        sortOrder={sortOrder}
        onSelectOrder={selectSortOrder}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  searchContainer: {
    flex: 1,
    marginRight: 10,
  },
  funnelButton: {
    backgroundColor: "#f0f0f0",
    padding: 10,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  listScrollContent: {
    paddingBottom: 20,
  },
  flatListContent: {
    paddingBottom: 20,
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
  emptyContainer: {
    padding: 40,
    alignItems: "center",
  },
  emptyText: {
    opacity: 0.5,
  },
});
