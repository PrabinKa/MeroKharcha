import "./global.css";
import { SafeAreaProvider } from "react-native-safe-area-context";
import RootNavigator from "./src/navigation/root_nav/RootNavigator";

function App() {

  return (
    <SafeAreaProvider>
      <RootNavigator/>
    </SafeAreaProvider>
  );
}

export default App;
