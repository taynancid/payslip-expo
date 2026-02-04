import { ThemedText } from "@/components/themed-text";
import { useAppSelector } from "@/store/hooks";
import { Directory, File, Paths } from "expo-file-system";
import { Stack, useLocalSearchParams } from "expo-router";
import * as Sharing from "expo-sharing";
import { DateTime } from "luxon";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { WebView } from "react-native-webview";

export default function PayslipDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const payslip = useAppSelector((state) =>
    state.payslips.list.find((p) => p.id === id),
  );

  const encodedPdfUrl = encodeURIComponent(payslip?.fileUri || "");
  const googleViewerUrl = `https://docs.google.com/viewer?url=${encodedPdfUrl}`;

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
      <View style={styles.container}>
        <ThemedText>Payslip not found</ThemedText>
      </View>
    );
  }

  const fromDate = DateTime.fromISO(payslip.fromDate).toFormat("MM-dd-yyyy");
  const toDate = DateTime.fromISO(payslip.toDate).toFormat("MM-dd-yyyy");

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: `Payslip ${id}` }} />
      <ScrollView>
        <View style={styles.content}>
          <View style={styles.card}>
            <ThemedText type="defaultSemiBold">Period</ThemedText>
            <ThemedText style={styles.detailText}>
              {fromDate} - {toDate}
            </ThemedText>

            <ThemedText type="defaultSemiBold">Title</ThemedText>
            <ThemedText style={styles.detailText}>{payslip.title}</ThemedText>

            {payslip.fileUri && (
              <>
                <ThemedText type="defaultSemiBold">File Preview</ThemedText>
                <View style={styles.imageContainer}>
                  <WebView
                    source={{ uri: googleViewerUrl }}
                    style={styles.payslipImage}
                    originWhitelist={["*"]}
                    scalesPageToFit
                    javaScriptEnabled={true}
                    domStorageEnabled={true}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false}
                  />
                </View>
                <Pressable onPress={() => handleDownload(payslip.fileUri)}>
                  <Text>Download</Text>
                </Pressable>
              </>
            )}
          </View>
        </View>
      </ScrollView>
    </View>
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
