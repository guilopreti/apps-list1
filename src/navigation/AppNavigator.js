import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import HomeScreen from "../screens/HomeScreen";
import ImcCalculator from "../screens/ImcCalculator";
import MovieTips from "../screens/MovieTips";
import ExpenseControl from "../screens/ExpenseControl";
import GuessNumber from "../screens/GuessNumber";
import HealthMonitor from "../screens/HealthMonitor";
import ExerciseTracker from "../screens/ExerciseTracker";
import TravelPlanner from "../screens/TravelPlanner";
import PaymentCalculator from "../screens/PaymentCalculator";

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Menu">
        <Stack.Screen name="Menu" component={HomeScreen} />
        <Stack.Screen name="Calculadora IMC" component={ImcCalculator} />
        <Stack.Screen name="Recomendações de Filmes" component={MovieTips} />
        <Stack.Screen name="Controle de Despesas" component={ExpenseControl} />
        <Stack.Screen name="Adivinhe o Número" component={GuessNumber} />
        <Stack.Screen name="Monitor de Saúde" component={HealthMonitor} />
        <Stack.Screen
          name="Rastreamento de Exercícios"
          component={ExerciseTracker}
        />
        <Stack.Screen
          name="Planejamento de Viagens"
          component={TravelPlanner}
        />
        <Stack.Screen
          name="Calculadora de Pagamentos"
          component={PaymentCalculator}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
