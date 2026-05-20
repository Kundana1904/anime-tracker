import React, { useState, useContext } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthContext } from './AuthContext';


export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);

  const handleLogin = async () => {
    try {
      const savedUser = await AsyncStorage.getItem('user');
      if (!savedUser) {
        Alert.alert('User not found. Please sign up first.');
        return;
      }

      const parsedUser = JSON.parse(savedUser);
      if (parsedUser.email === email && parsedUser.password === password) {
        await login(); 
      } else {
        Alert.alert('Incorrect email or password.');
      }
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert('Something went wrong.');
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>
        Login
      </Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        style={{
          borderWidth: 1,
          marginBottom: 10,
          padding: 8,
          borderRadius: 5,
        }}
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{
          borderWidth: 1,
          marginBottom: 20,
          padding: 8,
          borderRadius: 5,
        }}
      />

      <Button title="Login" onPress={handleLogin} />

      <Text style={{ marginTop: 20, textAlign: 'center' }}>
        Don't have an account?
      </Text>

      <Button title="Sign Up" onPress={() => navigation.navigate('SignUp')} />
    </View>
  );
}
