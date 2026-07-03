module.exports = {
  preset: "jest-expo",
  // Os matchers do @testing-library/react-native (v12.4+) são registrados
  // automaticamente ao importar a lib em um teste — nenhum setup extra é necessário.
  transformIgnorePatterns: [
    "node_modules/(?!((jest-)?react-native|@react-native(-community)?|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@shopify/.*|zustand))",
  ],
};
