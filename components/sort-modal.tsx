import { useThemeColor } from "@/hooks/use-theme-color";
import { Ionicons } from "@expo/vector-icons";
import { Modal, Pressable, StyleSheet, View } from "react-native";
import { ThemedText } from "./themed-text";

interface SortModalProps {
  isVisible: boolean;
  onClose: () => void;
  sortOrder: "asc" | "desc";
  onSelectOrder: (order: "asc" | "desc") => void;
}

export const SortModal = ({
  isVisible,
  onClose,
  sortOrder,
  onSelectOrder,
}: SortModalProps) => {
  const backgroundColor = useThemeColor({}, "background");
  const tintColor = useThemeColor({}, "tint");

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose}
    >
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        <View style={[styles.modalContent, { backgroundColor }]}>
          <View style={styles.modalHeader}>
            <ThemedText type="subtitle">Sort by Date</ThemedText>
          </View>

          <Pressable
            style={styles.modalOption}
            onPress={() => onSelectOrder("desc")}
          >
            <ThemedText
              style={[
                styles.optionText,
                sortOrder === "desc" && {
                  color: tintColor,
                  fontWeight: "bold",
                },
              ]}
            >
              Newest First
            </ThemedText>
            {sortOrder === "desc" && (
              <Ionicons name="checkmark" size={20} color={tintColor} />
            )}
          </Pressable>

          <View style={styles.modalSeparator} />

          <Pressable
            style={styles.modalOption}
            onPress={() => onSelectOrder("asc")}
          >
            <ThemedText
              style={[
                styles.optionText,
                sortOrder === "asc" && { color: tintColor, fontWeight: "bold" },
              ]}
            >
              Oldest First
            </ThemedText>
            {sortOrder === "asc" && (
              <Ionicons name="checkmark" size={20} color={tintColor} />
            )}
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContent: {
    width: "100%",
    maxWidth: 300,
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 10,
  },
  modalHeader: {
    marginBottom: 20,
    alignItems: "center",
  },
  modalOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
  },
  optionText: {
    fontSize: 18,
  },
  modalSeparator: {
    height: 1,
    backgroundColor: "#eee",
  },
});
