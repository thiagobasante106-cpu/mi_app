import { StyleSheet, TextInput } from "react-native";

export default function InputField({ placeholder }) {
  return (
    <TextInput
      style={styles.input}
      placeholder={placeholder}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginVertical: 5,
    borderRadius: 8
  }
});