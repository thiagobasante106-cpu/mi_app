import { useRouter } from "expo-router";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

// 🔥 Componente reutilizable
function Opcion({ titulo, descripcion, imagen, ruta }) {
  const router = useRouter();

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && { opacity: 0.8 },
      ]}
      onPress={() => router.push(ruta)}
    >
    <Image source={imagen} style={styles.imagen} />
      <View style={styles.infoContainer}>
        <Text style={styles.nombre}>{titulo}</Text>
        <Text style={styles.descripcion}>{descripcion}</Text>
      </View>
    </Pressable>
  );
}

export default function Detalle() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.titulo}>🍔 Arma tu pedido 🍟</Text>
        <Text style={styles.subtitulo}>
          Personaliza tu comida como quieras 😎
        </Text>
      </View>

      {/* OPCIONES */}

      <Opcion
        titulo="Arma tu Hamburguesa"
        descripcion="Elige pan, carne, queso, salsas y más ingredientes 🍔"
       imagen={require("../assets/images/hamburguesa.png")}
        ruta="/hamburguesa"
      />

      <Opcion
        titulo="Arma tu Salchipapa"
        descripcion="Escoge papas, salchicha, queso y salsas 🍟"
        imagen={require("../assets/images/salchipapa.png")}
        ruta="/salchipapa"
      />

      <Opcion
        titulo="Arma tu Hot Dog"
        descripcion="Personaliza tu perro con toppings deliciosos 🌭"
        imagen={require("../assets/images/hotdog.png")}
        ruta="/hotdog"
      />

      {/* BOTÓN VOLVER */}
      <Pressable style={styles.boton} onPress={() => router.back()}>
        <Text style={styles.botonTexto}>Volver al Menú</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff7ed",
  },

  header: {
    backgroundColor: "#dc2626",
    padding: 25,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    marginBottom: 15,
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
  },

  subtitulo: {
    fontSize: 16,
    color: "#ffe4e6",
    textAlign: "center",
    marginTop: 5,
  },

  card: {
    backgroundColor: "white",
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 20,
    overflow: "hidden",
    elevation: 5,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },

  imagen: {
    width: "100%",
    height: 180,
    resizeMode: "contain", // 🔥 importante para que se vea bien
    backgroundColor: "#fff",
  },

  infoContainer: {
    padding: 15,
  },

  nombre: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 5,
  },

  descripcion: {
    fontSize: 14,
    color: "#6b7280",
  },

  boton: {
    backgroundColor: "#f59e0b",
    margin: 15,
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
  },

  botonTexto: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});