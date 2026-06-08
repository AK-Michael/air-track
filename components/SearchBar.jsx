import { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";
import DropDownPicker from "react-native-dropdown-picker";

import { SEARCH_TYPES, getSearchPlaceholder } from "../constants/searchTypes";
import { useTheme } from "../hooks/useTheme";

export default function SearchBar({
  value,
  onChangeText,
  onSearch,
  searchType,
  onSearchTypeChange,
}) {
  const { colors, primary } = useTheme();
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(SEARCH_TYPES);

  return (
    <View style={[styles.container, { backgroundColor: colors.uiBackground }]}>
      <DropDownPicker
        open={open}
        value={searchType}
        items={items}
        setOpen={setOpen}
        setValue={onSearchTypeChange}
        setItems={setItems}
        placeholder="Select search type"
        style={[styles.dropdown, { backgroundColor: colors.background, borderColor: colors.iconColor }]}
        dropDownContainerStyle={{
          backgroundColor: colors.background,
          borderColor: colors.iconColor,
        }}
        textStyle={{ fontSize: 15, color: colors.title }}
        listItemLabelStyle={{ color: colors.title }}
        zIndex={3000}
        zIndexInverse={1000}
      />

      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: colors.background,
            borderColor: colors.iconColor,
            color: colors.title,
          },
        ]}
        placeholder={getSearchPlaceholder(searchType)}
        placeholderTextColor={colors.iconColor}
        value={value}
        onChangeText={onChangeText}
        autoCapitalize={searchType === "airport" || searchType === "flight" ? "characters" : "words"}
        returnKeyType="search"
        onSubmitEditing={onSearch}
      />

      <TouchableOpacity
        style={[styles.button, { backgroundColor: primary }]}
        onPress={onSearch}
      >
        <Text style={styles.buttonText}>Search</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  dropdown: {
    borderRadius: 10,
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 45,
    marginBottom: 12,
  },
  button: {
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
