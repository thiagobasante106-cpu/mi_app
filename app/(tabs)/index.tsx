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

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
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
});