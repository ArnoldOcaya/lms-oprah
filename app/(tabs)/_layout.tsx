import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack 
        screenOptions={{ 
          headerShown: false,
          // Premium global header overrides for screens that use it
          headerStyle: {
            backgroundColor: '#FFFFFF',
          },
          headerTitleStyle: {
            fontWeight: '700',
            fontSize: 18,
            color: '#111827',
          },
          headerTintColor: '#111827', // Crisp dark color for back buttons/arrows
          headerShadowVisible: false, // Removes ugly default bottom grey line
        }}
      >
        {/* Auth Screen Entry Point */}
        <Stack.Screen name="index" options={{ title: 'Login' }} />   
        
        {/* Main Application Dashboards */}
        <Stack.Screen name="home" options={{ title: 'Home' }} />    
      </Stack>
      
      {/* Clean, animated status bar indicators */}
      <StatusBar style="auto" animated={true} />
    </ThemeProvider>
  );
}
