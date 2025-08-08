import React from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AuthProvider, { useAuth } from './src/context/AuthContext';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import HomeScreen from './src/screens/HomeScreen';
import ItemsScreen from './src/screens/ItemsScreen';
import ItemDetailScreen from './src/screens/ItemDetailScreen';
import MapScreen from './src/screens/MapScreen';
import CameraScreen from './src/screens/CameraScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const Stack = createNativeStackNavigator();

function RootNavigator() {
  const { isAuthenticated } = useAuth();
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!isAuthenticated ? (
          <>
            <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'התחברות' }} />
            <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'הרשמה' }} />
          </>
        ) : (
          <>
            <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'בית' }} />
            <Stack.Screen name="Items" component={ItemsScreen} options={{ title: 'רשימת פריטים' }} />
            <Stack.Screen name="ItemDetail" component={ItemDetailScreen} options={{ title: 'פריט' }} />
            <Stack.Screen name="Map" component={MapScreen} options={{ title: 'מפה' }} />
            <Stack.Screen name="Camera" component={CameraScreen} options={{ title: 'מצלמה' }} />
            <Stack.Screen name="Notifications" component={NotificationsScreen} options={{ title: 'התראות' }} />
            <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'פרופיל' }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <PaperProvider>
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    </PaperProvider>
  );
}