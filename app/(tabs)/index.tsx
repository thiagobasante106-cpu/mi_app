import React, { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

// Separador visual
function Divider() {
  return <View style={styles.divisor} />;
}

// Título de sección
function Seccion({ icono, titulo }) {
  return (
    <View style={styles.seccionHeader}>
      <Text style={styles.seccionIcono}>{icono}</Text>
      <Text style={styles.seccionTitulo}>{titulo}</Text>
    </View>
  );
}

// Badge / Chip
function Badge({ texto }) {
  return (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>{texto}</Text>
    </View>
  );
}

// Botón reutilizable
function Boton({ texto, onPress }) {
  return (
    <Pressable style={styles.boton} onPress={onPress}>
      <Text style={styles.botonTexto}>{texto}</Text>
    </Pressable>
  );
}

// Campo de formulario
function Campo({ label, placeholder, teclado = "default" }) {
  return (
    <View style={styles.campo}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholder={placeholder}
        keyboardType={teclado}
        placeholderTextColor="#8a8a8a"
        style={styles.input}
      />
    </View>
  );
}

// Tarjeta informativa
function Tarjeta({ icono, titulo, descripcion }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardIcon}>{icono}</Text>
      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{titulo}</Text>
        <Text style={styles.cardText}>{descripcion}</Text>
      </View>
    </View>
  );
}

// Mini tarjeta
function MiniCard({ icono, titulo, valor }) {
  return (
    <View style={styles.miniCard}>
      <Text style={styles.miniIcon}>{icono}</Text>
      <Text style={styles.miniTitle}>{titulo}</Text>
      <Text style={styles.miniValue}>{valor}</Text>
    </View>
  );
}

// Fila de resumen
function Estadistica({ label, value }) {
  return (
    <View style={styles.statRow}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

export default function App() {
  const [estado, setEstado] = useState("Abierto");

  const cambiarEstado = () => {
    setEstado((prev) => (prev === "Abierto" ? "Cerrado" : "Abierto"));
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      {/* HEADER RESTAURANTE */}
      <View style={styles.header}>
        <Image
          source={require("../../assets/perfil.jpg")}
          style={styles.foto}
        />

        <View style={styles.headerInfo}>
          <Text style={styles.nombre}>Restaurante Sabor Urbano</Text>
          <Text style={styles.subtitulo}>Comida rápida & casera</Text>

          <View style={styles.estadoRow}>
            <Text style={styles.estadoLabel}>Estado:</Text>
            <Text style={styles.estado}>{estado}</Text>
          </View>

          <Boton texto="Cambiar estado" onPress={cambiarEstado} />
        </View>
      </View>

      {/* CATEGORÍAS */}
      <View style={styles.badgesContainer}>
        <Badge texto="🍔 Hamburguesas" />
        <Badge texto="🍕 Pizzas" />
        <Badge texto="🌭 Salchipapas" />
        <Badge texto="🥤 Bebidas" />
        <Badge texto="🍟 Combos" />
        <Badge texto="🍰 Postres" />
      </View>

      <Divider />

      {/* FORMULARIO PEDIDO */}
      <Seccion icono="📝" titulo="Realizar Pedido" />

      <Campo label="Nombre del cliente" placeholder="Ej: Santiago" />
      <Campo label="Plato principal" placeholder="Ej: Hamburguesa doble" />
      <Campo label="Bebida" placeholder="Ej: Gaseosa" />
      <Campo label="Dirección de entrega" placeholder="Tu dirección" />
      <Campo label="Comentarios" placeholder="Sin cebolla, extra queso..." />

      <Divider />

      {/* RESUMEN */}
      <Seccion icono="🍽️" titulo="Resumen del Pedido" />

      <View style={styles.miniGrid}>
        <MiniCard icono="🍔" titulo="Plato" valor="Hamburguesa" />
        <MiniCard icono="🥤" titulo="Bebida" valor="Cola" />
        <MiniCard icono="💰" titulo="Total" valor="$25.000" />
      </View>

      <View style={styles.statsBox}>
        <Text style={styles.statsTitle}>Estadísticas del Día</Text>
        <Estadistica label="Pedidos hoy" value="38" />
        <Estadistica label="Clientes atendidos" value="32" />
        <Estadistica label="Plato más vendido" value="Hamburguesa Especial" />
      </View>

      <Divider />

      {/* PLATOS DESTACADOS */}
      <Seccion icono="⭐" titulo="Platos Destacados" />

      <Tarjeta
        icono="🍔"
        titulo="Hamburguesa Especial"
        descripcion="Carne doble, queso cheddar y papas fritas."
      />
      <Tarjeta
        icono="🍕"
        titulo="Pizza Suprema"
        descripcion="Jamón, pepperoni, champiñones y extra queso."
      />
      <Tarjeta
        icono="🌭"
        titulo="Salchipapa Mixta"
        descripcion="Salchicha, carne, pollo y salsas especiales."
      />

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          🍽️ Gracias por elegir Restaurante Sabor Urbano.
        </Text>
        <Text style={styles.footerWarn}>
          🚚 Entregas rápidas en toda la ciudad.
        </Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#FFF8F0",
  },

  header: {
    backgroundColor: "#FF7043",
    borderRadius: 24,
    padding: 18,
    flexDirection: "row",
    gap: 15,
    elevation: 6,
  },

  foto: {
    width: 95,
    height: 95,
    borderRadius: 20,
  },

  headerInfo: {
    flex: 1,
    justifyContent: "center",
  },

  nombre: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
  },

  subtitulo: {
    color: "#FFE0B2",
    marginBottom: 8,
    fontSize: 14,
  },

  estadoRow: {
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
    marginBottom: 12,
  },

  estadoLabel: {
    fontWeight: "600",
    color: "#fff",
  },

  estado: {
    color: "#FFFDE7",
    fontWeight: "bold",
  },

  boton: {
    backgroundColor: "#fff",
    paddingVertical: 10,
    borderRadius: 30,
    alignItems: "center",
  },

  botonTexto: {
    color: "#FF7043",
    fontWeight: "bold",
  },

  badgesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 18,
  },

  badge: {
    backgroundColor: "#FFE0B2",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#E65100",
  },

  divisor: {
    height: 2,
    backgroundColor: "#FFD180",
    marginVertical: 22,
    borderRadius: 10,
  },

  seccionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 14,
  },

  seccionTitulo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#BF360C",
  },

  campo: {
    marginBottom: 16,
  },

  label: {
    marginBottom: 6,
    fontWeight: "600",
    color: "#5D4037",
  },

  input: {
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: "#FFCCBC",
    color: "#3E2723",
  },

  miniGrid: {
    flexDirection: "row",
    gap: 12,
  },

  miniCard: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 20,
    elevation: 3,
    alignItems: "center",
  },

  miniIcon: {
    fontSize: 22,
    marginBottom: 6,
  },

  miniTitle: {
    fontSize: 13,
    color: "#8D6E63",
  },

  miniValue: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 4,
    color: "#BF360C",
  },

  statsBox: {
    marginTop: 18,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    elevation: 3,
  },

  statsTitle: {
    fontWeight: "bold",
    marginBottom: 10,
    fontSize: 16,
    color: "#BF360C",
  },

  statRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#FFE0B2",
  },

  statLabel: {
    color: "#5D4037",
    fontWeight: "600",
  },

  statValue: {
    color: "#E65100",
    fontWeight: "bold",
  },

  card: {
    flexDirection: "row",
    gap: 14,
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 20,
    marginBottom: 14,
    elevation: 4,
    alignItems: "center",
  },

  cardIcon: {
    fontSize: 24,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#BF360C",
  },

  cardText: {
    color: "#6D4C41",
    marginTop: 3,
  },

  footer: {
    marginTop: 24,
    padding: 18,
    backgroundColor: "#FF7043",
    borderRadius: 20,
  },

  footerText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },

  footerWarn: {
    marginTop: 6,
    color: "#FFF3E0",
    fontSize: 13,
  },
});   