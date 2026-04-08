import { useRouter } from "expo-router";
import { Image, Pressable, ScrollView, StyleSheet, Text } from "react-native";

export default function Menu() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Menu</Text>

      <Image
        source={require("../assets/images/hamburguesa.png")}
        style={styles.imagen}
      />
      <Image
        source={require("../assets/images/hotdog.png")}
        style={styles.imagen}
      />
      <Image
        source={require("../assets/images/salchipapa.png")}
        style={styles.imagen}
      />

      <Pressable style={styles.boton} onPress={() => router.back()}>
        <Text style={styles.botonTexto}>Volver</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f4f6f8",
    padding: 20,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  imagen: {
    width: "100%",
    height: 200,
    borderRadius: 15,
    marginBottom: 15,
  },
  boton: {
    backgroundColor: "#111827",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  botonTexto: {
    color: "white",
    fontWeight: "bold",
  },
});