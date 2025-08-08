import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';
import * as WebBrowser from 'expo-web-browser';
import * as Facebook from 'expo-auth-session/providers/facebook';
import Constants from 'expo-constants';

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen({ navigation }) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [request, response, promptAsync] = Facebook.useAuthRequest({
    clientId: process.env.EXPO_PUBLIC_FACEBOOK_APP_ID || (Constants?.expoConfig?.extra?.facebookAppId ?? ''),
  });

  useEffect(() => {
    if (response?.type === 'success') {
      const { access_token } = response.params;
      // TODO: call backend with access_token to create/login user
      navigation.replace('Home');
    }
  }, [response]);

  const onLogin = async () => {
    try {
      await signIn(email, password);
      navigation.replace('Home');
    } catch (e) {
      alert('נכשלה התחברות, בדוק פרטים');
    }
  };

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text variant="titleLarge">ברוכים הבאים</Text>
      <TextInput label="אימייל" value={email} onChangeText={setEmail} autoCapitalize="none" />
      <TextInput label="סיסמה" value={password} onChangeText={setPassword} secureTextEntry />
      <Button mode="contained" onPress={onLogin}>התחבר</Button>
      <Button onPress={() => navigation.navigate('Register')}>אין לך משתמש? הרשמה</Button>
      <Button mode="outlined" disabled={!request} onPress={() => promptAsync()}>התחבר עם Facebook</Button>
    </View>
  );
}