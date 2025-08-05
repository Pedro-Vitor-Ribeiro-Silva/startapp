import { router } from "expo-router";
import { View, Text, StyleSheet } from "react-native";
import { Button } from "../components/button";

export default function Dashboard() {

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <Button onPress={() => router.back()} title="Voltar" />
    </View> 
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
    gap: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
