import { create } from "@/db";
import { Transaction } from "@/types/tranction";
import { useFocusEffect, useRoute } from "@react-navigation/native";
import { useRouter } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import React, { useCallback, useState } from "react";
import { FlatList, Text, TextInput, TouchableOpacity, View, Alert } from "react-native";

export default function FormPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"Income" | "Expense">("Expense");
  const db = useSQLiteContext();
  const router = useRouter()

  const handleAddTransaction = async () => {
    if (!title || !amount) {
      Alert.alert("Lỗi", "Vui lòng nhập đủ thông tin");
      return;
    }

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount)) {
      Alert.alert("Lỗi", "Số tiền phải là số hợp lệ");
      return;
    }

    try {
      const transaction: Transaction = {
        title: title,
        amount: Number(amount),
        type: type
      }

      

      await create(db, transaction)
      router.replace("/")
    } catch (error: any) {
      console.log("Insert error:", error);
      Alert.alert("Lỗi", "Không thể thêm giao dịch");
    }
  };

  return (
    <View className="flex-1 p-4 bg-white">
      <View className="mb-4 border-b pb-4">
        <Text className="text-lg font-bold mb-2">Thêm giao dịch</Text>

        <TextInput
          className="border border-gray-300 rounded p-2 mb-2"
          placeholder="Tiêu đề"
          value={title}
          onChangeText={setTitle}
        />

        <TextInput
          className="border border-gray-300 rounded p-2 mb-2"
          placeholder="Số tiền"
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
        />

        <View className="flex-row mb-2">
          <TouchableOpacity
            className={`flex-1 p-2 mr-2 rounded ${type === "Expense" ? "bg-red-500" : "bg-gray-200"}`}
            onPress={() => setType("Expense")}
          >
            <Text className={`text-center ${type === "Expense" ? "text-white" : "text-black"}`}>Chi</Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`flex-1 p-2 rounded ${type === "Income" ? "bg-green-500" : "bg-gray-200"}`}
            onPress={() => setType("Income")}
          >
            <Text className={`text-center ${type === "Income" ? "text-white" : "text-black"}`}>Thu</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          className="bg-blue-500 p-2 rounded"
          onPress={handleAddTransaction}
        >
          <Text className="text-white text-center font-semibold">Thêm</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
