import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import AddShowScreen from './AddShowScreen';

import { store, persistor } from './store';
import { AuthProvider, AuthContext } from './AuthContext';

import LoginScreen from './LoginScreen';
import SignUpScreen from './SignUpScreen';
import HomeScreen from './HomeScreen';
import DetailsScreen from './DetailsScreen';
import AnalyticsScreen from './AnalyticsScreen';
import ShareScreen from './ShareScreen';

const Stack = createStackNavigator();


function AppNavigator() {
  const { isLoggedIn } = React.useContext(AuthContext);

  if (isLoggedIn === null) return null; 

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isLoggedIn ? (
          <>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Details" component={DetailsScreen} />
            <Stack.Screen name="Analytics" component={AnalyticsScreen} />
            <Stack.Screen name="Share" component={ShareScreen} />
            <Stack.Screen name="AddShow" component={AddShowScreen} />

          </>
        ) : (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="SignUp" component={SignUpScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <AppNavigator />
        </PersistGate>
      </Provider>
    </AuthProvider>
  );
}
