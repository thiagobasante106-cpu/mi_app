import { Text, View } from '@/components/Themed';
import { StyleSheet } from 'react-native';

export default function TabOneScreen() {
  return (
    <View style={styles.container}>

      {/* Título principal */}
      <Text style={styles.title}>Mi App</Text>

      {/* Línea separadora */}
      <View style={styles.separator} />

      {/* Texto secundario */}
      <Text style={styles.subtitle}>
        Bienvenido
      </Text>

      {/* Descripción */}
      <Text style={styles.description}>
        Esta es mi primera aplicación en React Native
      </Text>

      {/* Texto inferior */}
      <Text style={styles.footer}>
        Desarrollado por mí 🚀
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#0f172a', // fondo oscuro moderno
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#38bdf8', // azul claro
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 22,
    color: '#facc15', // amarillo
    marginTop: 10,
  },

  description: {
    fontSize: 16,
    color: '#e5e7eb', // gris claro
    marginTop: 10,
    textAlign: 'center',
  },

  footer: {
    fontSize: 14,
    color: '#94a3b8',
    marginTop: 30,
  },

  separator: {
    height: 3,
    width: '70%',
    backgroundColor: '#38bdf8',
    marginVertical: 15,
    borderRadius: 5,
  },

});