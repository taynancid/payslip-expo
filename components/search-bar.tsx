import { useThemeColor } from "@/hooks/use-theme-color";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, TextInput, View } from "react-native";

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onClear: () => void;
  placeholder?: string;
}

export const SearchBar = ({
  value,
  onChangeText,
  onClear,
  placeholder = "Search payslips...",
}: SearchBarProps) => {
  const textColor = useThemeColor({}, "text");
  const iconColor = useThemeColor({}, "icon");
  const inputBgColor = "#f0f0f0";

  return (
    <View>
      <View style={[styles.searchSection, { backgroundColor: inputBgColor }]}>
        <Ionicons
          style={styles.searchIcon}
          name="search"
          size={20}
          color={iconColor}
        />
        <TextInput
          style={[styles.input, { color: textColor }]}
          placeholder={placeholder}
          placeholderTextColor="#888"
          value={value}
          onChangeText={onChangeText}
          underlineColorAndroid="transparent"
        />
        {value.length > 0 && (
          <Pressable onPress={onClear}>
            <Ionicons
              style={styles.clearIcon}
              name="close-circle"
              size={20}
              color={iconColor}
            />
          </Pressable>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  searchSection: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 10,
    paddingHorizontal: 10,
  },
  searchIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
  },
  clearIcon: {
    marginLeft: 10,
  },
});
