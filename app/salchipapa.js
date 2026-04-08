import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Salchipapa() {
  const router = useRouter();

  const [papas, setPapas] = useState("");
  const [proteina, setProteina] = useState("");
  const [salsa, setSalsa] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🍟 Arma tu Salchipapa</Text>

      <Text style={styles.sub}>Tipo de papa</Text>
      <Pressable style={styles.opcion} onPress={() => setPapas("Clásicas")}>
        <Text>Papas Clásicas</Text>
      </Pressable>
      <Pressable style={styles.opcion} onPress={() => setPapas("Criollas")}>
        <Text>Papas Criollas</Text>
      </Pressable>

      <Text style={styles.sub}>Proteína</Text>
      <Pressable style={styles.opcion} onPress={() => setProteina("Salchicha")}>
        <Text>Salchicha</Text>
      </Pressable>
      <Pressable style={styles.opcion} onPress={() => setProteina("Chorizo")}>
        <Text>Chorizo</Text>
      </Pressable>

      <Text style={styles.sub}>Salsas</Text>
      <Pressable style={styles.opcion} onPress={() => setSalsa("BBQ")}>
        <Text>BBQ</Text>
      </Pressable>
      <Pressable style={styles.opcion} onPress={() => setSalsa("Mayonesa")}>
        <Text>Mayonesa</Text>
      </Pressable>

      <Text style={styles.resultado}>
        🧾 {papas} - {proteina} - {salsa}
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