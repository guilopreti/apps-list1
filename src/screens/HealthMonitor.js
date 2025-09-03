import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const HealthMonitor = () => {
  const [energy, setEnergy] = useState();
  const [sleep, setSleep] = useState();
  const [stress, setStress] = useState();
  const [tips, setTips] = useState([]);
  const [overallScore, setOverallScore] = useState();

  const analyze = () => {
    const energyNum = Number(energy);
    const sleepNum = Number(sleep);
    const stressNum = Number(stress);

    let tipsList = [];

    // Dicas individuais
    if (sleepNum < 5) {
      tipsList.push("💤 Tente dormir mais cedo hoje");
    }

    if (stressNum > 7) {
      tipsList.push("🧘 Que tal fazer uma meditação de 5 minutos?");
    }

    if (energyNum < 4) {
      tipsList.push("⚡ Faça uma caminhada ao ar livre");
    }

    // Dicas combinadas
    if (sleepNum < 5 && stressNum > 7) {
      tipsList.push("🎯 Priorize o descanso - stress alto + sono ruim");
    }

    if (energyNum > 8 && sleepNum > 8 && stressNum < 3) {
      tipsList.push("🌟 Você está ótimo! Continue assim!");
    }

    if (energyNum < 5 && sleepNum < 5) {
      tipsList.push("😴 Considere tirar um cochilo de 20 minutos");
    }

    // Se não tem dicas específicas, dar uma geral
    if (tipsList.length === 0) {
      tipsList.push("✅ Você está bem! Mantenha os bons hábitos");
    }

    // Calcular pontuação geral
    const score = energyNum + sleepNum - stressNum;
    let scoreDescription = "";

    if (score >= 15) {
      scoreDescription = "Excelente! 🌟";
    } else if (score >= 10) {
      scoreDescription = "Bom 👍";
    } else if (score >= 5) {
      scoreDescription = "Moderado 😐";
    } else {
      scoreDescription = "Precisa de atenção 😟";
    }

    setTips(tipsList);
    setOverallScore(scoreDescription);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Monitor de Saúde</Text>

      <TextInput
        style={styles.input}
        placeholder="Nível de energia (1-10)"
        keyboardType="numeric"
        inputMode="numeric"
        value={energy}
        onChangeText={(text) => setEnergy(text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Qualidade do sono (1-10)"
        keyboardType="numeric"
        inputMode="numeric"
        value={sleep}
        onChangeText={(text) => setSleep(text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Nível de estresse (1-10)"
        keyboardType="numeric"
        inputMode="numeric"
        value={stress}
        onChangeText={(text) => setStress(text)}
      />

      <TouchableOpacity style={styles.button} onPress={() => analyze()}>
        <Text style={styles.buttonText}>Analisar</Text>
      </TouchableOpacity>

      {tips.length > 0 && (
        <View style={styles.resultContainer}>
          <Text style={styles.scoreText}>Status: {overallScore}</Text>

          <Text style={styles.tipsTitle}>Dicas para você:</Text>

          {tips.map((tip, index) => (
            <Text key={index} style={styles.tipText}>
              {tip}
            </Text>
          ))}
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
    padding: 15,
    backgroundColor: "white",
    borderRadius: 8,
  },
  scoreText: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
    color: "#333",
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  tipText: {
    fontSize: 16,
    marginBottom: 8,
    lineHeight: 22,
    color: "#666",
  },
});

export default HealthMonitor;
