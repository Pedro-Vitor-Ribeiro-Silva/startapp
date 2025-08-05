import { useState } from "react";
import { View, Text, StyleSheet, Alert } from "react-native";

import { router } from "expo-router";

import { Button } from "../components/button";
import { Input } from "../components/input";

export default function Index() {

    
    const [name, setName] = useState("")
  function handleMessage() {
    // console.log("Testando!");
    Alert.alert("Olá Pedro Vitor!");
  }

  function handleNext() {
   router.navigate("/dashboard") 
  }


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Olá {name}</Text>

      <Input onChangeText={setName}/>

      <Button title="Entrar" onPress={handleMessage} />
      <Button title="Dashboard" onPress={handleNext} />

      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 32,
    justifyContent: "center",
    gap: 16,
  },
  title: {
    color: "red",
    fontSize: 24,
    fontWeight: "bold",
  },
});
