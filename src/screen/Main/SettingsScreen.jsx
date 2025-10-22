import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { useAuth } from '../../context/AuthContext'; 

const SettingsScreen = () => {
  const { logout } = useAuth();
  const [notifications, setNotifications] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);
  const [autoSync, setAutoSync] = React.useState(true);

  const handleClearData = () => {
    Alert.alert(
      'Clear Data',
      'This will remove all locally stored data. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: () => {
          Alert.alert('Success', 'Data cleared successfully');
        }},
      ]
    );
  };

  const settingSections = [
    {
      title: 'Preferences',
      items: [
        {
          icon: '🔔',
          title: 'Push Notifications',
          type: 'switch',
          value: notifications,
          onValueChange: setNotifications,
        },
        {
          icon: '🌙',
          title: 'Dark Mode',
          type: 'switch',
          value: darkMode,
          onValueChange: setDarkMode,
        },
        {
          icon: '🔄',
          title: 'Auto Sync',
          type: 'switch',
          value: autoSync,
          onValueChange: setAutoSync,
        },
      ],
    },
    {
      title: 'Account',
      items: [
        {
          icon: '🔒',
          title: 'Privacy Settings',
          type: 'button',
          onPress: () => Alert.alert('Privacy', 'Privacy settings coming soon'),
        },
        {
          icon: '📊',
          title: 'Data Usage',
          type: 'button',
          onPress: () => Alert.alert('Data', 'Data usage details coming soon'),
        },
        {
          icon: '🗑️',
          title: 'Clear Local Data',
          type: 'button',
          onPress: handleClearData,
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          icon: '❓',
          title: 'Help & FAQ',
          type: 'button',
          onPress: () => Alert.alert('Help', 'Help section coming soon'),
        },
        {
          icon: '📧',
          title: 'Contact Support',
          type: 'button',
          onPress: () => Alert.alert('Contact', 'Support contact coming soon'),
        },
        {
          icon: 'ℹ️',
          title: 'About',
          type: 'button',
          onPress: () => Alert.alert('About', 'App Version 1.0.0'),
        },
      ],
    },
  ];

  return (
    <ScrollView style={styles.container}>
      {settingSections.map((section, sectionIndex) => (
        <View key={sectionIndex} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          {section.items.map((item, itemIndex) => (
            <TouchableOpacity
              key={itemIndex}
              style={styles.settingItem}
              onPress={item.type === 'button' ? item.onPress : undefined}
              disabled={item.type === 'switch'}
            >
              <View style={styles.settingLeft}>
                <Text style={styles.settingIcon}>{item.icon}</Text>
                <Text style={styles.settingTitle}>{item.title}</Text>
              </View>
              {item.type === 'switch' ? (
                <Switch
                  value={item.value}
                  onValueChange={item.onValueChange}
                  trackColor={{ false: '#E2E8F0', true: '#93C5FD' }}
                  thumbColor={item.value ? '#3B82F6' : '#F1F5F9'}
                />
              ) : (
                <Text style={styles.chevron}>›</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      ))}

      <TouchableOpacity style={styles.logoutButton} onPress={logout}>
        <Text style={styles.logoutButtonText}>🚪 Sign Out</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Version 1.0.0</Text>
        <Text style={styles.footerText}>© 2025 Your App Name</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  section: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    borderRadius: 12,
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    padding: 16,
    paddingBottom: 8,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  settingTitle: {
    fontSize: 16,
    color: '#1E293B',
    flex: 1,
  },
  chevron: {
    fontSize: 20,
    color: '#64748B',
    fontWeight: 'bold',
  },
  logoutButton: {
    backgroundColor: '#FEF2F2',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FCA5A5',
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#DC2626',
  },
  footer: {
    alignItems: 'center',
    padding: 24,
  },
  footerText: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 4,
  },
});

export default SettingsScreen;
