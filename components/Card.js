import { StyleSheet, Text, View } from "react-native";

export default function Card({ title, description }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f2f2f2",
    padding: 15,
    borderRadius: 10,
    marginVertical: 10
  },
  title: {
    fontWeight: "bold",
    fontSize: 16
  }
});