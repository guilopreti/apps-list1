import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Picker } from "@react-native-picker/picker";

const ExerciseTracker = () => {
  const [exerciseMinutes, setExerciseMinutes] = useState();
  const [goal, setGoal] = useState();
  const [exerciseType, setExerciseType] = useState();
  const [feedback, setFeedback] = useState([]);
  const [progressStatus, setProgressStatus] = useState();

  const analyze = () => {
    const minutes = Number(exerciseMinutes);
    const goalMinutes = Number(goal);
    const type = exerciseType?.toLowerCase();

    let feedbackList = [];
    let progress = "";

    // Calcular progresso em relação à meta
    const percentage = (minutes / goalMinutes) * 100;

    if (percentage >= 100) {
      progress = "🎯 Meta atingida! Parabéns!";
      feedbackList.push("🌟 Excelente! Você superou sua meta de hoje!");
    } else if (percentage >= 80) {
      progress = "🔥 Quase lá! Faltam poucos minutos";
      feedbackList.push(
        `💪 Ótimo progresso! Faltam apenas ${goalMinutes - minutes} minutos`,
      );
    } else if (percentage >= 50) {
      progress = "👍 No caminho certo";
      feedbackList.push(
        `⚡ Você está na metade! Continue assim, faltam ${
          goalMinutes - minutes
        } minutos`,
      );
    } else {
      progress = "🚀 Vamos começar!";
      feedbackList.push(
        `💪 Ainda dá tempo! Faltam ${
          goalMinutes - minutes
        } minutos para sua meta`,
      );
    }

    // Feedback baseado no tipo de exercício
    if (type?.includes("cardio")) {
      if (minutes < 30) {
        feedbackList.push("🏃 Para cardio, tente aumentar para 30+ minutos");
      } else {
        feedbackList.push("❤️ Perfeito para saúde cardiovascular!");
      }
    }

    if (type?.includes("musculação")) {
      if (minutes < 45) {
        feedbackList.push("🏋️ Para musculação, 45+ minutos é ideal");
      } else {
        feedbackList.push("💪 Ótimo tempo para ganho de força!");
      }
    }

    if (type?.includes("yoga") || type?.includes("pilates")) {
      feedbackList.push("🧘 Excelente para flexibilidade e bem-estar mental!");
    }

    // Sugestões baseadas no tempo total
    if (minutes < 20) {
      feedbackList.push("⏰ Que tal adicionar 10 min de caminhada?");
    } else if (minutes > 90) {
      feedbackList.push("🔥 Cuidado para não overtraining - descanse amanhã!");
    }

    // Sugestões de exercícios adicionais
    if (percentage >= 100) {
      feedbackList.push("🎯 Extra: Adicione 5 min de alongamento para relaxar");
    } else if (percentage < 50) {
      feedbackList.push(
        "💡 Sugestão: 10 min de exercícios em casa (flexões, agachamentos)",
      );
    }

    setFeedback(feedbackList);
    setProgressStatus(progress);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Rastreamento de Exercícios</Text>

      <TextInput
        style={styles.input}
        placeholder="Minutos de exercício hoje"
        keyboardType="numeric"
        inputMode="numeric"
        value={exerciseMinutes}
        onChangeText={(text) => setExerciseMinutes(text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Meta de minutos (ex: 60)"
        keyboardType="numeric"
        inputMode="numeric"
        value={goal}
        onChangeText={(text) => setGoal(text)}
      />

      <Picker
        selectedValue={exerciseType}
        onValueChange={(value) => {
          setExerciseType(value);
        }}
        style={styles.input}
      >
        <Picker.Item label="Tipo de exercício" value="" />
        <Picker.Item label="Cardio" value="Cardio" />
        <Picker.Item label="Musculação" value="Musculação" />
        <Picker.Item label="Yoga" value="Yoga" />
        <Picker.Item label="Pilates" value="Pilates" />
      </Picker>

      <TouchableOpacity style={styles.button} onPress={() => analyze()}>
        <Text style={styles.buttonText}>Analisar Progresso</Text>
      </TouchableOpacity>

      {feedback.length > 0 && (
        <View style={styles.resultContainer}>
          <Text style={styles.statusText}>{progressStatus}</Text>

          <Text style={styles.feedbackTitle}>Seu feedback:</Text>

          {feedback.map((item, index) => (
            <Text key={index} style={styles.feedbackText}>
              {item}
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
  statusText: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
    color: "#333",
  },
  feedbackTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  feedbackText: {
    fontSize: 16,
    marginBottom: 8,
    lineHeight: 22,
    color: "#666",
  },
});

export default ExerciseTracker;
