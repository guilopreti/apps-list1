import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Picker } from "@react-native-picker/picker";

const PaymentCalculator = () => {
  const [price, setPrice] = useState();
  const [amount, setAmout] = useState();
  const [paymentType, setPaymentType] = useState();
  const [discount, setDiscount] = useState();
  const [finalPayment, setFinalPayment] = useState();
  const [initialPayment, setInitialPaymet] = useState();

  const calculate = () => {
    const value = price * amount;

    setInitialPaymet(value);

    switch (paymentType) {
      case "0 - A Vista":
        setDiscount("25%");
        setFinalPayment((value - value * 0.25).toFixed(2));
        break;
      case "1 - Cheque (30 dias)":
        setDiscount("20%");
        setFinalPayment((value - value * 0.2).toFixed(2));
        break;
      case "2 - Crédito (2x)":
        setDiscount("10%");
        setFinalPayment((value - value * 0.1).toFixed(2));
        break;
      case "3 - Crédito (3x)":
        setDiscount("5%");
        setFinalPayment((value - value * 0.05).toFixed(2));
        break;
      case "Outra - Negociada com vendedor":
        setDiscount("0%");
        setFinalPayment(value.toFixed(2));
        break;
      default:
        break;
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculadora de Pagamentos</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite o valor do produto (Ex: 70.5)"
        keyboardType="decimal-pad"
        inputMode="decimal"
        value={price}
        onChangeText={(text) => setPrice(text)}
      />
      <TextInput
        style={styles.input}
        placeholder="Digite a quantidade (Ex: 2)"
        keyboardType="numeric"
        inputMode="numeric"
        value={amount}
        onChangeText={(text) => setAmout(text)}
      />

      <Picker
        selectedValue={paymentType}
        onValueChange={(value) => {
          setPaymentType(value);
        }}
        style={styles.input}
      >
        <Picker.Item label="Tipo de pagamento" value="" />
        <Picker.Item label="0 - A Vista" value="0 - A Vista" />
        <Picker.Item
          label="1 - Cheque (30 dias)"
          value="1 - Cheque (30 dias)"
        />
        <Picker.Item label="2 - Crédito (2x)" value="2 - Crédito (2x)" />
        <Picker.Item label="3 - Crédito (3x)" value="3 - Crédito (3x)" />
        <Picker.Item
          label="Outra - Negociada com vendedor"
          value="Outra - Negociada com vendedor"
        />
      </Picker>

      <TouchableOpacity style={styles.button} onPress={() => calculate()}>
        <Text style={styles.buttonText}>Calcular</Text>
      </TouchableOpacity>

      {finalPayment && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>
            O valor da sua compra é de R$ {initialPayment}
          </Text>
          <Text style={styles.resultText}>
            Com a seguinte forma de pagamento: {paymentType}
          </Text>
          <Text style={styles.resultText}>
            Você consegue um desconto de {discount}
          </Text>
          <Text style={styles.resultText}>
            E sua compra sai por R$ {finalPayment}
          </Text>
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

export default PaymentCalculator;
