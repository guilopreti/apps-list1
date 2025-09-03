import { Picker } from "@react-native-picker/picker";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

const MovieTips = () => {
  const [gender, setGender] = useState();
  const [movie, setMovie] = useState();

  const getMovieRecommendation = () => {
    switch (gender) {
      case "Ação":
        setMovie("Mad Max: Estrada da Fúria");
        break;
      case "Comédia":
        setMovie("Se Beber, Não Case!");
        break;
      case "Drama":
        setMovie("Forrest Gump");
        break;
      case "Romance":
        setMovie("Titanic");
        break;
      case "Terror":
        setMovie("Invocação do Mal");
        break;
      case "Ficção Científica":
        setMovie("Interestelar");
        break;
      case "Animação":
        setMovie("Toy Story");
        break;
      case "Fantasia":
        setMovie("O Senhor dos Anéis: A Sociedade do Anel");
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    getMovieRecommendation();
  }, [gender]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recomendações de Filmes</Text>

      <View>
        <Text>Escolha um gênero:</Text>
        <Picker
          selectedValue={gender}
          onValueChange={(value) => {
            setGender(value);
          }}
        >
          <Picker.Item label="Selecione uma opção" value="" />
          <Picker.Item label="Ação" value="Ação" />
          <Picker.Item label="Comédia" value="Comédia" />
          <Picker.Item label="Drama" value="Drama" />
          <Picker.Item label="Romance" value="Romance" />
          <Picker.Item label="Terror" value="Terror" />
          <Picker.Item label="Ficção Científica" value="Ficção Científica" />
          <Picker.Item label="Animação" value="Animação" />
          <Picker.Item label="Fantasia" value="Fantasia" />
        </Picker>
      </View>

      {movie && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>Recomendamos o filme: {movie}</Text>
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

export default MovieTips;
