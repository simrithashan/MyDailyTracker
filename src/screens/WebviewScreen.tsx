import React, { useState } from "react";
import { SafeAreaView, Text } from "react-native";
import { WebView } from "react-native-webview";

export default function WebviewScreen() {
  const [error, setError] = useState("");

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {error ? (
        <Text style={{ padding: 16, color: "red" }}>{error}</Text>
      ) : (
        <WebView
          style={{ flex: 1 }}
          source={{ uri: "http://10.0.2.2:6060" }}
          javaScriptEnabled
          domStorageEnabled
          onError={({ nativeEvent }) => {
            setError(
              `${nativeEvent.code}: ${nativeEvent.description}\n${nativeEvent.url}`,
            );
          }}
          onHttpError={({ nativeEvent }) => {
            setError(`HTTP ${nativeEvent.statusCode}: ${nativeEvent.url}`);
          }}
        />
      )}
    </SafeAreaView>
  );
}