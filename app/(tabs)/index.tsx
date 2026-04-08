import { Video } from "expo-av";
import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

function TarjetaComida({ nombre, precio, imagen }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: imagen }} style={styles.imagen} />
      <Text style={styles.nombre}>{nombre}</Text>
      <Text style={styles.precio}>${precio}</Text>
    </View>
  );
}

export default function Home() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.titulo}>🍔 FoodBuilder</Text>
        <Text style={styles.subtitulo}>
          ¡Arma tu comida favorita con solo un click!
        </Text>
      </View>

     
    <Video
  source={require("../../assets/images/patricio.mp4")}
  style={styles.video}
  resizeMode="cover"
  shouldPlay
  isLooping
  isMuted
/>

      {/* BOTONES */}
      <Pressable
        style={styles.boton}
        onPress={() => router.push("/detalle")}
      >
        <Text style={styles.botonTexto}>Arma tu pedido 🍔</Text>
      </Pressable>

      <Pressable
        style={styles.botonSecundario}
        onPress={() => router.push("/galeria")}
      >
        <Text style={styles.botonTexto}>Ver Menú 🍟</Text>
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

  /* 🎥 VIDEO */
video: {
  width: "20%",
  height: 320,
  alignSelf: "center",
  marginBottom: 20,
},

  card: {
    backgroundColor: "white",
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 20,
    overflow: "hidden",
    elevation: 5,
  },

  imagen: {
    width: "100%",
    height: 180,
  },

  nombre: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
    marginLeft: 15,
    color: "#111827",
  },

  precio: {
    fontSize: 16,
    color: "#16a34a",
    marginLeft: 15,
    marginBottom: 15,
    marginTop: 5,
  },

  boton: {
    backgroundColor: "#f59e0b",
    margin: 15,
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
  },

  botonSecundario: {
    backgroundColor: "#111827",
    marginHorizontal: 15,
    marginBottom: 30,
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