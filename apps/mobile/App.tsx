import { View } from 'react-native';
import { Provider as PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';

import { theme } from './src/theme/theme';
import { WelcomeScreen } from './src/screens';

export default function App() {
  return (
    <View style={{ flex: 1, backgroundColor: '#ECEFED' }}>
      `<StatusBar
        style="dark"
        backgroundColor="#ECEFED"
        translucent={false}
      />

      <PaperProvider theme={theme}>
        <WelcomeScreen />
      </PaperProvider>
    </View>
  );
}
