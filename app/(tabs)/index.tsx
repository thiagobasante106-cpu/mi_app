<<<<<<< HEAD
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
=======
import React, { useState } from "react";
import { Button, Image, ScrollView, StyleSheet, Text, View } from "react-native";

import Badge from "../../components/Badge";
import Card from "../../components/Card";
import InputField from "../../components/InputField";

export default function App() {

  const [mensaje, setMensaje] = useState("Presiona el botón");

  return (
    <ScrollView style={styles.container}>

      <Image
       source={require("../../assets/carro.jpg")}
        style={styles.image}
      />

      <Text style={styles.title}>Mi Aplicación React Native</Text>
      <Text style={styles.subtitle}>Ejemplo de práctica</Text>

      <Text>{mensaje}</Text>

      <Button
        title="Cambiar estado"
        onPress={() => setMensaje("El estado cambió")}
      />

      <Text style={styles.section}>Formulario</Text>

      <InputField placeholder="Nombre" />
      <InputField placeholder="Apellido" />
      <InputField placeholder="Correo" />

      <Text style={styles.section}>Tarjetas</Text>

      <Card
        title="Información 1"
        description="Esta es una tarjeta informativa."
      />

      <Card
        title="Información 2"
        description="Otra tarjeta reutilizable."
      />

      <Text style={styles.section}>Badges</Text>

      <View style={styles.badges}>
        <Badge text="React" />
        <Badge text="JavaScript" />
        <Badge text="Mobile" />
      </View>

>>>>>>> fa6b804a518d072b21f624451f2af7bceedced5c
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
<<<<<<< HEAD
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
=======
    padding: 20
  },

  image: {
    width: 120,
    height: 120,
    alignSelf: "center",
    marginBottom: 15
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center"
  },

  subtitle: {
    textAlign: "center",
    marginBottom: 20
  },

  section: {
    fontSize: 18,
    marginTop: 20,
    fontWeight: "bold"
  },

  badges: {
    flexDirection: "row"
  }
>>>>>>> fa6b804a518d072b21f624451f2af7bceedced5c
});