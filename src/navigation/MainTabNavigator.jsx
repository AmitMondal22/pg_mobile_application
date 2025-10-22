import React, { useEffect } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Platform, View, Text, Animated, Easing, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import HomeScreen from '../screen/Main/HomeScreen'; 
import ProfileScreen from '../screen/Main/ProfileScreen'; 
import SettingsScreen from '../screen/Main/SettingsScreen'; 
import HomeStack from './HomeStack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Tab = createBottomTabNavigator();

// Modern blue theme color palette
const colors = {
  primary: '#2563EB',        
  primaryLight: '#3B82F6',   
  primaryDark: '#1E40AF',    
  activeTint: '#2563EB',     
  inactiveTint: '#94A3B8',   
  tabBarBg: '#FFFFFF',       
  activeBg: '#EFF6FF',       
  shadowColor: '#1E293B',    
  labelColor: '#64748B',     
  activeLabelColor: '#1E40AF',
  accent: '#60A5FA',         
  border: '#E2E8F0',         
};

// Enhanced animated tab bar icon component
const AnimatedTabIcon = ({ iconName, focused, label }) => {
  const scaleAnim = React.useRef(new Animated.Value(1)).current;
  const opacityAnim = React.useRef(new Animated.Value(0.6)).current;
  const translateYAnim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: focused ? 1.05 : 1,
        friction: 4,
        tension: 80,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: focused ? 1 : 0.5,
        duration: 300,
        easing: Easing.bezier(0.4, 0.0, 0.2, 1),
        useNativeDriver: true,
      }),
      Animated.spring(translateYAnim, {
        toValue: focused ? -3 : 0,
        friction: 5,
        tension: 100,
        useNativeDriver: true,
      }),
    ]).start();
  }, [focused]);

  return (
    <View style={styles.tabIconContainer}>
      <View
        style={[
          styles.tabIconWrapper,
          {
            backgroundColor: focused ? colors.activeBg : 'transparent',
            paddingHorizontal: focused ? 20 : 12,
            minWidth: focused ? 90 : 48,
          },
        ]}
      >
        <Animated.View
          style={{
            transform: [
              { scale: scaleAnim },
              { translateY: translateYAnim }
            ],
            opacity: opacityAnim,
          }}
        >
          <Icon
            name={iconName}
            size={24}
            color={focused ? colors.activeTint : colors.inactiveTint}
          />
        </Animated.View>
        {focused && (
          <View style={styles.labelContainer}>
            <Text 
              style={styles.labelText}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {label}
            </Text>
          </View>
        )}
      </View>
      {focused && (
        <View style={styles.activeIndicator} />
      )}
    </View>
  );
};

const MainTabNavigator = () => {
  const insets = useSafeAreaInsets();
  
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.activeTint,
        tabBarInactiveTintColor: colors.inactiveTint,
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.tabBarBg,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          paddingTop: 8,
          paddingHorizontal: 16,
          position: 'relative',
          shadowColor: colors.shadowColor,
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.08,
          shadowRadius: 12,
          elevation: 8,
          paddingBottom: insets.bottom + 8,
          height: 65 + insets.bottom,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
        },
        tabBarItemStyle: {
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          marginHorizontal: 4,
          paddingVertical: 4,
        },
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeStack}
        options={{
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon 
              iconName={focused ? "home" : "home-outline"}
              focused={focused} 
              label="Home"
            />
          ),
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon 
              iconName={focused ? "person" : "person-outline"}
              focused={focused} 
              label="Profile"
            />
          ),
        }}
      />
      <Tab.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon 
              iconName={focused ? "settings" : "settings-outline"}
              focused={focused} 
              label="Settings"
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  tabIconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    borderRadius: 24,
    height: 40,
    paddingVertical: 8,
  },
  labelContainer: {
    marginLeft: 8,
    maxWidth: 80,
  },
  labelText: {
    color: colors.activeLabelColor,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -12,
    width: 32,
    height: 3,
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
});

export default MainTabNavigator;
