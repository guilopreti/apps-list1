# Lista de Apps Mobile (React Native + Expo)

Projeto desenvolvido como atividade da disciplina de Desenvolvimento Mobile, reunindo vários miniaplicativos em um único app React Native.

A ideia principal foi praticar:
- navegação entre telas;
- gerenciamento de estado com hooks (`useState`, `useEffect`);
- formulários e validação simples de entradas;
- regras de negócio e feedback ao usuário.

## Visão geral

O app abre em um menu principal e permite navegar para diferentes funcionalidades independentes, cada uma representando um exercício prático.

## Funcionalidades

### 1) Calculadora IMC
- Recebe peso e altura.
- Calcula o IMC.
- Exibe classificação (abaixo do peso, normal, sobrepeso, obesidade).

### 2) Recomendações de Filmes
- Usuário escolhe um gênero em um seletor.
- O app retorna uma sugestão de filme para o gênero selecionado.

### 3) Controle de Despesas
- Recebe receita e despesa mensal.
- Calcula percentual de economia.
- Exibe uma recomendação baseada no resultado.

### 4) Adivinhe o Número
- Gera um número aleatório entre 1 e 100.
- Usuário tenta acertar com palpites.
- O app informa se o número correto é maior ou menor e permite reiniciar o jogo quando acertar.

### 5) Monitor de Saúde
- Coleta nível de energia, qualidade do sono e nível de estresse.
- Calcula um status geral.
- Mostra dicas personalizadas com base na combinação das respostas.

### 6) Rastreamento de Exercícios
- Recebe minutos de exercício e meta diária.
- Considera também o tipo de treino.
- Exibe progresso e sugestões de melhoria.

### 7) Planejamento de Viagens
- Usuário escolhe uma preferência de viagem.
- O app sugere um destino no Brasil e um ponto turístico.

### 8) Calculadora de Pagamentos
- Recebe valor do produto e quantidade.
- Aplica desconto de acordo com a forma de pagamento.
- Mostra valor original, desconto e valor final.

## Tecnologias utilizadas

- React Native
- Expo
- React Navigation (Stack)
- @react-native-picker/picker
- JavaScript (ES6+)

## Estrutura do projeto

```text
apps-list1/
  app.json
  index.js
  package.json
  src/
    App.js
    navigation/
      AppNavigator.js
    screens/
      HomeScreen.js
      ImcCalculator.js
      MovieTips.js
      ExpenseControl.js
      GuessNumber.js
      HealthMonitor.js
      ExerciseTracker.js
      TravelPlanner.js
      PaymentCalculator.js
```

## Como executar localmente

Pré-requisitos:
- Node.js instalado
- Expo CLI (via `npx`)

Passos:
1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o projeto:
   ```bash
   npm start
   ```
3. Escolha onde abrir:
- Android (`npm run android`)
- iOS (`npm run ios`)
- Web (`npm run web`)

## Objetivo acadêmico

Este projeto foi construído com foco didático para praticar conceitos fundamentais de desenvolvimento mobile com React Native, especialmente construção de interfaces, navegação e lógica de negócio em telas independentes.

## Possíveis melhorias futuras

- Validação mais robusta dos campos numéricos.
- Padronização visual dos componentes.
- Separação de lógica em utilitários/serviços.
- Inclusão de testes.
- Persistência de dados (ex.: AsyncStorage).

---

Se você chegou até aqui pelo GitHub: este repositório representa uma coleção de exercícios práticos de mobile e a evolução dos conceitos aprendidos em sala.
