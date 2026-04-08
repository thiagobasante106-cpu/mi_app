import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Hotdog() {
  const router = useRouter();

  const [pan, setPan] = useState("");
  const [salchicha, setSalchicha] = useState("");
  const [salsa, setSalsa] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🌭 Arma tu Hot Dog</Text>

      <Text style={styles.sub}>Tipo de pan</Text>
      <Pressable style={styles.opcion} onPress={() => setPan("Normal")}>
        <Text>Pan Normal</Text>
      </Pressable>
      <Pressable style={styles.opcion} onPress={() => setPan("Integral")}>
        <Text>Pan Integral</Text>
      </Pressable>

      <Text style={styles.sub}>Tipo de salchicha</Text>
      <Pressable style={styles.opcion} onPress={() => setSalchicha("Tradicional")}>
        <Text>Tradicional</Text>
      </Pressable>
      <Pressable style={styles.opcion} onPress={() => setSalchicha("Americana")}>
        <Text>Americana</Text>
      </Pressable>

      <Text style={styles.sub}>Salsas</Text>
      <Pressable style={styles.opcion} onPress={() => setSalsa("Ketchup")}>
        <Text>Ketchup</Text>
      </Pressable>
      <Pressable style={styles.opcion} onPress={() => setSalsa("Mostaza")}>
        <Text>Mostaza</Text>
      </Pressable>

      <Text style={styles.resultado}>
        🧾 {pan} - {salchicha} - {salsa}
      </Text>

      <Pressable style={styles.boton} onPress={() => router.back()}>
        <Text style={styles.botonTexto}>Volver</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff7ed",
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
  },
  sub: {
    marginTop: 10,
    fontWeight: "bold",
  },
  opcion: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    marginTop: 5,
  },
  resultado: {
    marginTop: 20,
    fontWeight: "bold",
    color: "#dc2626",
  },
  boton: {
    backgroundColor: "#f59e0b",
    padding: 12,
    marginTop: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  botonTexto: {
    color: "white",
    fontWeight: "bold",
  },
});