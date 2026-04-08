import { StyleSheet, Text, View } from "react-native";

export default function Badge({ text }) {
  return (
    <View style={styles.badge}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: "#007BFF",
    padding: 8,
    borderRadius: 20,
    margin: 5
  },
  text: {
    color: "white"
  }
});