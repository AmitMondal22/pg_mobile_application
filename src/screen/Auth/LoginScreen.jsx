import React, { useState } from 'react';
import { 
  Dimensions, 
  Keyboard, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView, 
  StyleSheet, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  TouchableWithoutFeedback, 
  View, 
  Image,
  StatusBar
} from 'react-native';
import Svg, { Defs, LinearGradient, Path, Stop, Circle } from 'react-native-svg';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAuth } from '../../context/AuthContext';
import useAuthApi from '../../services/api/useAuthApi';

const { width, height } = Dimensions.get('window');

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const { login } = useAuth();
  const { apiLogin } = useAuthApi();

  const handleLogin = async () => {
    Keyboard.dismiss();
    setErrorMessage(''); // Clear previous errors
    
    let resawait = await apiLogin(email, password);
    console.log(":::::::::::::::::", resawait);
    
    if (resawait.success) {
      await login({user: resawait.user, token: resawait.token});
    } else {
      setErrorMessage('Invalid email or password. Please try again.');
    }
  };

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1976D2" />

      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : -200}
      >
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollViewContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            {/* Header with Curved Background */}
            <View style={styles.headerContainer}>
              <Svg
                height={220}
                width={width}
                style={styles.svgCurve}
                viewBox={`0 0 ${width} 220`}
              >
                <Defs>
                  <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0" stopColor="#42A5F5" stopOpacity="1" />
                    <Stop offset="0.5" stopColor="#2196F3" stopOpacity="1" />
                    <Stop offset="1" stopColor="#1976D2" stopOpacity="1" />
                  </LinearGradient>
                </Defs>
                <Path
                  d={`
                    M0,0 
                    L0,160 
                    Q${width / 4},200 ${width / 2},190
                    Q${(3 * width) / 4},180 ${width},200
                    L${width},0 
                    Z
                  `}
                  fill="url(#grad)"
                />
                <Circle cx={width * 0.2} cy="60" r="40" fill="rgba(255,255,255,0.1)" />
                <Circle cx={width * 0.8} cy="120" r="60" fill="rgba(255,255,255,0.08)" />
              </Svg>

              <View style={styles.logoContainer}>
                <View style={styles.logoCircle}>
                  <Image
                    source={require('../../assets/logo.png')}
                    style={styles.logoImage}
                  />
                </View>
              </View>
            </View>

            {/* Content Container */}
            <View style={styles.contentContainer}>
              <Text style={styles.welcomeTitle}>Welcome Back!</Text>
              <Text style={styles.welcomeSubtitle}>
                Login to continue your journey
              </Text>

              {/* Error Message */}
              {errorMessage ? (
                <View style={styles.errorContainer}>
                  <Icon name="error-outline" size={18} color="#F44336" />
                  <Text style={styles.errorText}>{errorMessage}</Text>
                </View>
              ) : null}

              {/* Email Input */}
              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, emailFocused && styles.inputLabelFocused]}>
                  Email Address
                </Text>
                <View style={styles.inputWrapper}>
                  <Icon
                    name="email"
                    size={20}
                    color={emailFocused ? '#2196F3' : '#90CAF9'}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.textInput}
                    placeholder="Enter your email"
                    placeholderTextColor="#B3E5FC"
                    value={email}
                    onChangeText={setEmail}
                    onFocus={() => setEmailFocused(true)}
                    onBlur={() => setEmailFocused(false)}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    returnKeyType="next"
                    blurOnSubmit={false}
                  />
                </View>
                <View style={styles.underlineContainer}>
                  <View style={styles.underlineBase} />
                  {emailFocused && <View style={styles.underlineActive} />}
                </View>
              </View>

              {/* Password Input */}
              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, passwordFocused && styles.inputLabelFocused]}>
                  Password
                </Text>
                <View style={styles.inputWrapper}>
                  <Icon
                    name="lock"
                    size={20}
                    color={passwordFocused ? '#2196F3' : '#90CAF9'}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={[styles.textInput, styles.passwordInput]}
                    placeholder="Enter your password"
                    placeholderTextColor="#B3E5FC"
                    value={password}
                    onChangeText={setPassword}
                    onFocus={() => setPasswordFocused(true)}
                    onBlur={() => setPasswordFocused(false)}
                    secureTextEntry={!showPassword}
                    returnKeyType="done"
                    onSubmitEditing={handleLogin}
                  />
                  <TouchableOpacity
                    style={styles.eyeIcon}
                    onPress={() => setShowPassword(!showPassword)}
                    activeOpacity={0.7}
                  >
                    <Icon
                      name={showPassword ? 'visibility' : 'visibility-off'}
                      size={22}
                      color={passwordFocused ? '#2196F3' : '#64B5F6'}
                    />
                  </TouchableOpacity>
                </View>
                <View style={styles.underlineContainer}>
                  <View style={styles.underlineBase} />
                  {passwordFocused && <View style={styles.underlineActive} />}
                </View>
              </View>

              {/* Forgot Password */}
              <TouchableOpacity
                style={styles.forgotPasswordContainer}
                activeOpacity={0.7}
              >
                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                <Icon name="arrow-forward" size={16} color="#42A5F5" />
              </TouchableOpacity>

              {/* Login Button */}
              <TouchableOpacity
                style={styles.loginButton}
                onPress={handleLogin}
                activeOpacity={0.8}
              >
                <View style={styles.loginButtonContent}>
                  <Text style={styles.loginButtonText}>Login</Text>
                  <Icon name="arrow-forward" size={20} color="#FFFFFF" />
                </View>
              </TouchableOpacity>

              {/* Extra spacing for keyboard */}
              <View style={styles.bottomSpacing} />
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
    minHeight: height,
  },
  headerContainer: {
    height: 220,
    position: 'relative',
    overflow: 'hidden',
  },
  svgCurve: {
    position: 'absolute',
    top: 0,
  },
  logoContainer: {
    position: 'absolute',
    top: 70,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#2196F3',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 15,
    borderWidth: 4,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  logoImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    resizeMode: 'contain',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: 30,
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1565C0',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  welcomeSubtitle: {
    fontSize: 15,
    color: '#64B5F6',
    textAlign: 'center',
    marginBottom: 40,
    fontWeight: '400',
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFEBEE',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#F44336',
    gap: 10,
  },
  errorText: {
    flex: 1,
    fontSize: 14,
    color: '#D32F2F',
    fontWeight: '500',
  },
  inputContainer: {
    marginBottom: 28,
  },
  inputLabel: {
    fontSize: 14,
    color: '#64B5F6',
    marginBottom: 10,
    fontWeight: '600',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  inputLabelFocused: {
    color: '#2196F3',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5FBFF',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 4,
  },
  inputIcon: {
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 16,
    color: '#1565C0',
    fontWeight: '500',
  },
  passwordInput: {
    paddingRight: 40,
  },
  eyeIcon: {
    position: 'absolute',
    right: 15,
    padding: 5,
  },
  underlineContainer: {
    marginTop: 2,
    height: 2,
    position: 'relative',
  },
  underlineBase: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    height: 2,
    width: '100%',
    backgroundColor: '#E3F2FD',
  },
  underlineActive: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    height: 2,
    width: '100%',
    backgroundColor: '#2196F3',
  },
  forgotPasswordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: 40,
    gap: 4,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: '#42A5F5',
    fontWeight: '600',
  },
  loginButton: {
    borderRadius: 30,
    marginBottom: 30,
    shadowColor: '#2196F3',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 12,
    overflow: 'hidden',
  },
  loginButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    backgroundColor: '#2196F3',
    borderRadius: 30,
    gap: 10,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1.2,
  },
  bottomSpacing: {
    height: 50,
  },
});

export default LoginScreen;
