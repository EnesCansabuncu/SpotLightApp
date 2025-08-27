import { COLORS } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    paddingBottom: 60,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    marginTop: 40,
  },
  emptyText: {
    color: COLORS.grey,
  },
});


