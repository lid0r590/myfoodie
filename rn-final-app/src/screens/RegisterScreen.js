import React, { useState } from 'react';
import { View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onRegister = async () => {
    try {
      await register(name, email, password);
      navigation.replace('Home');
    } catch (e) {
      alert('הרשמה נכשלה');
    }
  };

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text variant="titleLarge">הרשמה</Text>
      <TextInput label="שם" value={name} onChangeText={setName} />
      <TextInput label="אימייל" value={email} onChangeText={setEmail} autoCapitalize="none" />
      <TextInput label="סיסמה" value={password} onChangeText={setPassword} secureTextEntry />
      <Button mode="contained" onPress={onRegister}>צור משתמש</Button>
      <Button onPress={() => navigation.goBack()}>כבר יש משתמש? התחבר</Button>
    </View>
  );
}