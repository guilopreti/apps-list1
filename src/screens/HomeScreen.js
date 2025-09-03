import { View, Text, Button, StyleSheet } from "react-native";

const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menu de Aplicativos</Text>
      <Button
        title="Calculadora IMC"
        onPress={() => navigation.navigate("Calculadora IMC")}
      />
      <Button
        title="Recomendações de Filmes"
        onPress={() => navigation.navigate("Recomendações de Filmes")}
      />
      <Button
        title="Controle de Despesas"
        onPress={() => navigation.navigate("Controle de Despesas")}
      />
      <Button
        title="Adivinhe o Número"
        onPress={() => navigation.navigate("Adivinhe o Número")}
      />
      <Button
        title="Monitor de Saúde"
        onPress={() => navigation.navigate("Monitor de Saúde")}
      />
      <Button
        title="Rastreamento de Exercícios"
        onPress={() => navigation.navigate("Rastreamento de Exercícios")}
      />
      <Button
        title="Planejamento de Viagens"
        onPress={() => navigation.navigate("Planejamento de Viagens")}
      />
      <Button
        title="Calculadora de Pagamentos"
        onPress={() => navigation.navigate("Calculadora de Pagamentos")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 24,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
});

export default HomeScreen;
