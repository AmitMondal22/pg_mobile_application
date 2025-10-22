import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuth } from '../context/AuthContext'; 
import LoadingScreen from '../screen/System/LoadingScreen'; 
import LoginScreen from '../screen/Auth/LoginScreen'; 
import MainTabNavigator from './MainTabNavigator'; 

const Stack = createStackNavigator();

const AppNavigator = () => {
  const { user, isLoading } = useAuth();
  console.log(">>>>>>>>>");
  console.log("_____________",user);
  if (isLoading) {
    return <LoadingScreen />;
  }
  console.log(">>>>>>>>>");
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {user ? (
        <Stack.Screen name="Main" component={MainTabNavigator} />
      ) : (
        <Stack.Screen name="Auth" component={LoginScreen} />
      )}
    </Stack.Navigator>
  );
};

export default AppNavigator;
