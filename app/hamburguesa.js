import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Hamburguesa() {
  const router = useRouter();

  const [pan, setPan] = useState("");
  const [carne, setCarne] = useState("");
  const [salsa, setSalsa] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🍔 Arma tu Hamburguesa</Text>

      <Text style={styles.sub}>Tipo de pan</Text>
      <Pressable style={styles.opcion} onPress={() => setPan("Integral")}>
        <Text>Pan Integral</Text>
      </Pressable>
      <Pressable style={styles.opcion} onPress={() => setPan("Normal")}>
        <Text>Pan Normal</Text>
      </Pressable>

      <Text style={styles.sub}>Tipo de carne</Text>
      <Pressable style={styles.opcion} onPress={() => setCarne("Res")}>
        <Text>Carne de Res</Text>
      </Pressable>
      <Pressable style={styles.opcion} onPress={() => setCarne("Pollo")}>
        <Text>Pollo</Text>
      </Pressable>

      <Text style={styles.sub}>Salsas</Text>
      <Pressable style={styles.opcion} onPress={() => setSalsa("BBQ")}>
        <Text>BBQ</Text>
      </Pressable>
      <Pressable style={styles.opcion} onPress={() => setSalsa("Mayonesa")}>
        <Text>Mayonesa</Text>
      </Pressable>

      <Text style={styles.resultado}>
        🧾 {pan} - {carne} - {salsa}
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
    padding: 20,
    backgroundColor: "#fff7ed",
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
    padding: 10,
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