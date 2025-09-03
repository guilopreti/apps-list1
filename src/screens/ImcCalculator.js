import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const ImcCalculator = () => {
  const [weight, setWeight] = useState();
  const [height, setHeight] = useState();
  const [imc, setImc] = useState();
  const [description, setDescription] = useState();

  const calculate = () => {
    const result = weight / height ** 2;

    setImc(result.toFixed(2));

    if (result < 18.5) {
      setDescription("Você está abaixo do peso");
    } else if (result >= 18.5 && result < 25) {
      setDescription("Você está com um peso normal");
    } else if (result >= 25 && result < 30) {
      setDescription("Você está com sobrepeso");
    } else if (result >= 30) {
      setDescription("Você está com obesidade");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculadora IMC</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu peso (Ex: 70.5)"
        keyboardType="decimal-pad"
        inputMode="decimal"
        value={weight}
        onChangeText={(text) => setWeight(text)}
      />
      <TextInput
        style={styles.input}
        placeholder="Digite sua altura (Ex: 1.75)"
        keyboardType="decimal-pad"
        inputMode="decimal"
        value={height}
        onChangeText={(text) => setHeight(text)}
      />
      <TouchableOpacity style={styles.button} onPress={() => calculate()}>
        <Text style={styles.buttonText}>Calcular</Text>
      </TouchableOpacity>

      {imc && description && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>{imc}</Text>
          <Text style={styles.resultText}>{description}</Text>
        </View>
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

export default ImcCalculator;
