import Reactotron from "reactotron-react-native";

// biome-ignore lint/correctness/useHookAtTopLevel: useReactNative é método do Reactotron, não um hook React
Reactotron.configure({ name: "RN Boilerplate" }).useReactNative().connect();

export default Reactotron;
