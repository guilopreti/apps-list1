import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
} from "react-native";

const GuessNumber = () => {
  const [number, setNumber] = useState(Math.floor(Math.random() * 100) + 1);
  const [guess, setGuess] = useState();
  const [description, setDescription] = useState();
  const [right, setRight] = useState(false);

  const calculate = () => {
    if (guess === number) {
      setDescription("Parabéns! Você acertou o número! 🎉");
      setRight(true);
    } else if (guess > number) {
      setDescription("Infelizmente você não acertou! Tente um número menor!");
    } else if (guess < number) {
      setDescription("Infelizmente você não acertou! Tente um número maior!");
    }
  };

  const restart = () => {
    setNumber(Math.floor(Math.random() * 100) + 1);
    setGuess("");
    setDescription("");
    setRight(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Adivinhe o Número entre 1 e 100</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu palpite"
        keyboardType="numeric"
        inputMode="numeric"
        value={guess}
        onChangeText={(text) => setGuess(Number(text))}
      />

      <TouchableOpacity style={styles.button} onPress={() => calculate()}>
        <Text style={styles.buttonText}>Adivinhar</Text>
      </TouchableOpacity>

      {description && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>{description}</Text>
        </View>
      )}

      {right && (
        <TouchableOpacity style={styles.button} onPress={() => restart()}>
          <Text style={styles.buttonText}>Jogar Novamente</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    backgroundColor: "white",
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    fontSize: 16,
  },
  button: {
    backgroundColor: "#4CAF50",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  resultContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "white",
    borderRadius: 8,
    alignItems: "center",
  },
  resultText: {
    fontSize: 18,
    marginBottom: 5,
    textAlign: "center",
  },
});

export default GuessNumber;
