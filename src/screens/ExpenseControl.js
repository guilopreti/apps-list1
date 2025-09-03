import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const ExpenseControl = () => {
  const [income, setIncome] = useState();
  const [expenses, setExpenses] = useState();
  const [percentage, serPercentage] = useState();
  const [description, setDescription] = useState();

  const calculate = () => {
    const saving = income - expenses;

    const result = (saving * 100) / income;

    serPercentage(result.toFixed(2));

    if (result > 15) {
      setDescription("Invista seu dinheiro");
    } else if (result >= 10 && result <= 15) {
      setDescription("Vamos investir no próximo mês");
    } else if (result < 10) {
      setDescription("Vamos continuar tentando");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Controle de Despesas</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite sua receita do mês (Ex: 1700.50)"
        keyboardType="decimal-pad"
        inputMode="decimal"
        value={income}
        onChangeText={(text) => setIncome(text)}
      />
      <TextInput
        style={styles.input}
        placeholder="Digite sua despesa do mês (Ex: 1000.75)"
        keyboardType="decimal-pad"
        inputMode="decimal"
        value={expenses}
        onChangeText={(text) => setExpenses(text)}
      />
      <TouchableOpacity style={styles.button} onPress={() => calculate()}>
        <Text style={styles.buttonText}>Calcular</Text>
      </TouchableOpacity>

      {percentage && description && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>
            Sua economia foi de {percentage}%
          </Text>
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

export default ExpenseControl;
