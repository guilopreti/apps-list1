import { useState } from "react";
import { Picker } from "@react-native-picker/picker";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const TravelPlanner = () => {
  const [preference, setPreference] = useState("");
  const [destination, setDestination] = useState("");
  const [attraction, setAttraction] = useState("");

  const planTrip = () => {
    let destinationText = "";
    let attractionText = "";

    if (preference === "praia") {
      destinationText = "🏖️ Florianópolis, SC";
      attractionText =
        "Praia de Jurerê Internacional - águas cristalinas e infraestrutura completa";
    } else if (preference === "montanha") {
      destinationText = "🏔️ Campos do Jordão, SP";
      attractionText =
        "Teleférico e Vila Capivari - vista incrível e clima europeu";
    } else if (preference === "historica") {
      destinationText = "🏛️ Ouro Preto, MG";
      attractionText =
        "Igreja de São Francisco de Assis - arquitetura barroca única";
    } else if (preference === "aventura") {
      destinationText = "🏕️ Chapada Diamantina, BA";
      attractionText = "Cachoeira da Fumaça - trilha e visual espetacular";
    } else if (preference === "urbano") {
      destinationText = "🌆 São Paulo, SP";
      attractionText = "Mercado Municipal e Pinacoteca - cultura e gastronomia";
    } else if (preference === "natureza") {
      destinationText = "🌿 Bonito, MS";
      attractionText = "Rio da Prata - flutuação com peixes coloridos";
    }

    setDestination(destinationText);
    setAttraction(attractionText);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Planejamento de Viagens</Text>

      <View>
        <Text style={styles.label}>Escolha sua preferência:</Text>
        <Picker
          selectedValue={preference}
          onValueChange={(itemValue) => setPreference(itemValue)}
          style={styles.input}
        >
          <Picker.Item label="Selecione uma opção" value="" />
          <Picker.Item label="🏖️ Praias" value="praia" />
          <Picker.Item label="🏔️ Montanhas" value="montanha" />
          <Picker.Item label="🏛️ Cidades Históricas" value="historica" />
          <Picker.Item label="🏕️ Aventura" value="aventura" />
          <Picker.Item label="🌆 Urbano/Metrópole" value="urbano" />
          <Picker.Item label="🌿 Natureza/Ecoturismo" value="natureza" />
        </Picker>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => planTrip()}>
        <Text style={styles.buttonText}>Planejar Viagem</Text>
      </TouchableOpacity>

      {destination && (
        <View style={styles.resultContainer}>
          <Text style={styles.recommendationTitle}>
            Recomendação para você:
          </Text>

          <Text style={styles.destinationText}>{destination}</Text>
          <Text style={styles.attractionText}>{attraction}</Text>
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
  label: {
    fontSize: 16,
    padding: 10,
    paddingBottom: 0,
    color: "#666",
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
    padding: 15,
    backgroundColor: "white",
    borderRadius: 8,
  },
  recommendationTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
    color: "#333",
  },
  destinationText: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
    color: "#4CAF50",
  },
  attractionText: {
    fontSize: 16,
    lineHeight: 22,
    textAlign: "center",
    color: "#666",
  },
});

export default TravelPlanner;
