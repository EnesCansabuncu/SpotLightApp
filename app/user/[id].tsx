import { COLORS } from "@/constants/theme";
import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

export default function UserProfile() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const user = useQuery(api.users.getUserById as any, id ? { id } : "skip");

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background, padding: 16 }}>
      {user ? (
        <View style={{ gap: 8 }}>
          <Text style={{ color: COLORS.white, fontSize: 18, fontWeight: "700" }}>{user.fullname}</Text>
          <Text style={{ color: COLORS.grey }}>@{user.username}</Text>
        </View>
      ) : (
        <Text style={{ color: COLORS.grey }}>Profil yükleniyor…</Text>
      )}
    </View>
  );
}


