import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useAppSelector } from "@/store/hooks";
import { Directory, File, Paths } from "expo-file-system";
import { Image } from "expo-image";
import { Stack, useLocalSearchParams } from "expo-router";
import * as Sharing from "expo-sharing";
import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

export default function PayslipDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const payslip = useAppSelector((state) =>
    state.payslips.list.find((p) => p.id === id),
  );

  const handleDownload = async (fileUri: string) => {
    try {
      const destination = new Directory(Paths.cache, "payslips");
      if (!destination.exists) {
        destination.create();
      }
      const downloadFile = await File.downloadFileAsync(fileUri, destination, {
        idempotent: true,
      });

      if (downloadFile) {
        await Sharing.shareAsync(downloadFile.uri);
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (!payslip) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Payslip not found</ThemedText>
      </ThemedView>
    );
  }

  const fromDate = new Date(payslip.fromDate).toLocaleDateString();
  const toDate = new Date(payslip.toDate).toLocaleDateString();

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen options={{ title: `Payslip ${id}` }} />
      <ThemedView style={styles.content}>
        <ThemedText type="title">Detail View</ThemedText>
        <ThemedView style={styles.card}>
          <ThemedText type="defaultSemiBold">Period</ThemedText>
          <ThemedText style={styles.detailText}>
            {fromDate} - {toDate}
          </ThemedText>

          <ThemedText type="defaultSemiBold">Title</ThemedText>
          <ThemedText style={styles.detailText}>{payslip.title}</ThemedText>

          <ThemedView style={styles.imageContainer}>
            <Image
              source={payslip.file}
              style={[styles.payslipImage, { contentMode: "contain" } as any]}
            />
          </ThemedView>
          <Pressable onPress={() => handleDownload(payslip.fileUri)}>
            <Text>Download</Text>
          </Pressable>
        </ThemedView>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    gap: 16,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: "rgba(150, 150, 150, 0.1)",
    gap: 8,
  },
  detailText: {
    fontSize: 16,
    opacity: 0.8,
  },
  imageContainer: {
    marginTop: 20,
    height: 300,
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 8,
    overflow: "hidden",
  },
  payslipImage: {
    flex: 1,
    width: "100%",
  },
});
