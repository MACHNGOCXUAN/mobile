import { SafeAreaProvider } from "react-native-safe-area-context";
import "../global.css";
import { Slot, Tabs } from "expo-router";
import { ScrollView, Text } from "react-native";
import { SQLiteProvider } from "expo-sqlite";
import { initTable } from "@/db";

export default function Layout() {
  return (
    <SQLiteProvider databaseName="APP" onInit={(db) => initTable(db)}>
      <SafeAreaProvider>
        <Tabs
          screenOptions={{
            headerShown: true,
            headerTitle: "Quan ly thu chi",
          }}
        ></Tabs>
      </SafeAreaProvider>
    </SQLiteProvider>
  );
}
