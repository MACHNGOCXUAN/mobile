import { getAllTracsaction } from "@/db";
import { Transaction } from "@/types/tranction";
import { useFocusEffect } from "@react-navigation/native";
import { useSQLiteContext } from "expo-sqlite";
import React, { useCallback, useState } from "react";
import { FlatList, Text, View } from "react-native";

export default function Page() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const db = useSQLiteContext();

  const handleFetch = useCallback(async () => {
    const res = await getAllTracsaction(db, 0);
    setTransactions(res);
  }, [db]);

  useFocusEffect(
    useCallback(() => {
      handleFetch();
    }, [handleFetch])
  );

  console.log("hnkj: ", transactions);
  

  return (
    <View className="flex flex-1 p-4">
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {
          return (
            <View className="border-b border-gray-300 py-3">
              <Text className="text-lg font-semibold">{item.title}</Text>
              <Text>Số tiền: {item.amount}</Text>
              <Text>Loại: {item.type}</Text>
            </View>
          );
        }}
      />
    </View>
  );
}
