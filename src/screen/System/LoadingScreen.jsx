import React, { useEffect } from 'react';
import {
  Dimensions,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const { width } = Dimensions.get('window');

const LoadingScreen = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        if (onFinish) {
          await onFinish();
        }
      } catch (error) {
        console.error('Error finishing loading screen:', error);
        if (onFinish) {
          await onFinish();
        }
      }
    }, 2500);

    return () => {
      clearTimeout(timer);
    };
  }, [onFinish]);

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
        translucent={false}
      />

      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <View style={styles.logoBackground}>
            <Text style={styles.logoText}>ERP</Text>
          </View>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.companyName}>AI Watan Poultry</Text>
          <Text style={styles.systemName}>Enterprise Resource Planning</Text>
        </View>

        <View style={styles.loadingContainer}>
          <View style={styles.iconContainer}>
            <Icon name="cog" size={32} color="#6B7280" />
          </View>
          <Text style={styles.loadingText}>Loading System</Text>
          <Text style={styles.subText}>Setting up your workspace</Text>
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={styles.progressFill} />
          </View>
        </View>

        <Text style={styles.footerText}>Powered by IoTBlitz LLP</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
  },
  // Logo Section
  logoContainer: {
    marginBottom: 48,
  },
  logoBackground: {
    width: 120,
    height: 120,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  logoText: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1E40AF',
    letterSpacing: 1,
  },
  // Text Content
  textContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  companyName: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  systemName: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    letterSpacing: 0.3,
    fontWeight: '500',
  },
  // Loading Section
  loadingContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  loadingText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
    letterSpacing: 0.3,
  },
  subText: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 18,
  },
  // Progress Section
  progressContainer: {
    width: '100%',
    maxWidth: 200,
    marginBottom: 40,
  },
  progressBar: {
    width: '100%',
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    width: '60%',
    height: '100%',
    backgroundColor: '#3B82F6',
    borderRadius: 2,
  },
  // Footer
  footerText: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
    fontStyle: 'italic',
    position: 'absolute',
    bottom: 40,
  },
});

export default LoadingScreen;
