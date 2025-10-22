import React from 'react';
import { StatusBar, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';

const App = () => {
  console.log('App started >>>>>>>>>>>>>');

  return (
    <AuthProvider>
      {/* SafeAreaProvider fixes both top & bottom safe areas on all Android/iOS */}
      <SafeAreaProvider>
        {/* Configure the StatusBar */}
        <StatusBar
          barStyle="dark-content"
          backgroundColor="#ffffffff"
          translucent={false} // set false so backgroundColor is applied
        />

        {/* SafeAreaView ensures content stays inside safe screen area */}
        <SafeAreaView
          style={{
            flex: 1,
            backgroundColor: '#FFFFFF',
          }}
        >
          <NavigationContainer>
            <AppNavigator />
          </NavigationContainer>
        </SafeAreaView>
      </SafeAreaProvider>
    </AuthProvider>
  );
};

export default App;
