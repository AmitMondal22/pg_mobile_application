import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  TextInput,
  ScrollView, 
  useWindowDimensions,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Easing
} from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons'
import LinearGradient from 'react-native-linear-gradient'
import Header from '../../../component/system/Header'

const EmployeeEditScreen = ({ route, navigation }) => {
  const { width } = useWindowDimensions()
  const isTablet = width > 768
  const { employee } = route?.params || {}

  // Animation refs
  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(50)).current
  const scaleAnim = useRef(new Animated.Value(0.95)).current

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    position: '',
    department: '',
    email: '',
    phone: '',
    employeeId: '',
    status: 'Active'
  })

  // Validation state
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [focusedField, setFocusedField] = useState(null)

  // Load employee data if editing
  useEffect(() => {
    if (employee) {
      setFormData(employee)
    }
    
    // Butter smooth entrance animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        easing: Easing.out(Easing.back(1.2)),
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 400,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      })
    ]).start()
  }, [employee])

  const departments = [
    'Engineering', 'Product', 'Design', 'Human Resources', 
    'Marketing', 'Sales', 'Finance'
  ]

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) newErrors.name = 'Name is required'
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }

    const phoneRegex = /^\+91\s\d{5}\s\d{5}$/
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required'
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Phone format: +91 98765 43210'
    }

    if (!formData.position.trim()) newErrors.position = 'Position is required'
    if (!formData.department.trim()) newErrors.department = 'Department is required'
    if (!formData.employeeId.trim()) newErrors.employeeId = 'Employee ID is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = async () => {
    if (!validateForm()) return

    setIsLoading(true)
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      Alert.alert(
        'Success', 
        employee ? 'Employee updated successfully!' : 'Employee created successfully!',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      )
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }))
    }
  }

  const getResponsiveStyles = () => ({
    padding: isTablet ? 28 : 20,
    fontSize: {
      title: isTablet ? 28 : 24,
      subtitle: isTablet ? 16 : 14,
      input: isTablet ? 16 : 15,
      label: isTablet ? 13 : 12,
    },
    inputHeight: isTablet ? 62 : 56,
    spacing: isTablet ? 24 : 20,
  })

  const responsive = getResponsiveStyles()

  const renderInput = (field, label, options = {}) => {
    const { 
      placeholder, 
      keyboardType = 'default', 
      autoCapitalize = 'words',
      multiline = false,
      secureTextEntry = false,
      icon
    } = options

    const isFocused = focusedField === field
    const hasError = errors[field]
    const hasValue = formData[field]?.length > 0

    return (
      <Animated.View 
        style={[
          styles.inputContainer, 
          { 
            marginBottom: responsive.spacing,
            transform: [{ scale: scaleAnim }]
          }
        ]}
      >
        <Text style={[styles.label, { fontSize: responsive.fontSize.label }]}>
          {label}
        </Text>
        
        <View style={[
          styles.inputWrapper, 
          { height: multiline ? 100 : responsive.inputHeight },
          isFocused && styles.inputFocused,
          hasError && styles.inputError,
          hasValue && styles.inputFilled
        ]}>
          {icon && (
            <Ionicons 
              name={icon} 
              size={20} 
              color={
                hasError ? '#EF4444' : 
                isFocused ? '#3B82F6' : 
                hasValue ? '#059669' : '#9CA3AF'
              } 
              style={styles.inputIcon} 
            />
          )}
          <TextInput
            style={[
              styles.textInput, 
              { fontSize: responsive.fontSize.input },
              multiline && styles.multilineInput
            ]}
            value={formData[field]}
            onChangeText={(value) => updateField(field, value)}
            onFocus={() => setFocusedField(field)}
            onBlur={() => setFocusedField(null)}
            placeholder={placeholder || label}
            placeholderTextColor="#B8BCC8"
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            multiline={multiline}
            secureTextEntry={secureTextEntry}
          />
        </View>
        
        {hasError && (
          <Animated.View style={styles.errorContainer}>
            <Ionicons name="alert-circle" size={14} color="#EF4444" />
            <Text style={styles.errorText}>{hasError}</Text>
          </Animated.View>
        )}
      </Animated.View>
    )
  }

  const renderStatusToggle = () => (
    <Animated.View 
      style={[
        styles.inputContainer, 
        { 
          marginBottom: responsive.spacing,
          transform: [{ scale: scaleAnim }]
        }
      ]}
    >
      <Text style={[styles.label, { fontSize: responsive.fontSize.label }]}>
        Status
      </Text>
      <View style={styles.statusContainer}>
        <TouchableOpacity
          style={[
            styles.statusButton,
            formData.status === 'Active' && styles.statusActive
          ]}
          onPress={() => updateField('status', 'Active')}
          activeOpacity={0.8}
        >
          <Ionicons 
            name="checkmark-circle" 
            size={18} 
            color={formData.status === 'Active' ? '#FFFFFF' : '#059669'} 
          />
          <Text style={[
            styles.statusText,
            formData.status === 'Active' && styles.statusActiveText
          ]}>
            Active
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.statusButton,
            formData.status === 'Inactive' && styles.statusInactive
          ]}
          onPress={() => updateField('status', 'Inactive')}
          activeOpacity={0.8}
        >
          <Ionicons 
            name="close-circle" 
            size={18} 
            color={formData.status === 'Inactive' ? '#FFFFFF' : '#EF4444'} 
          />
          <Text style={[
            styles.statusText,
            formData.status === 'Inactive' && styles.statusInactiveText
          ]}>
            Inactive
          </Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  )

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Gradient Background */}
      <LinearGradient
        colors={['#F8FAFC', '#F1F5F9', '#E2E8F0']}
        style={StyleSheet.absoluteFillObject}
      />
      
      <Header />
      
      <Animated.View
        style={[
          styles.contentContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}
      >
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={[styles.scrollContent, { padding: responsive.padding }]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Glass Card Container */}
          <View style={styles.glassCard}>
            {/* Header */}
            <View style={styles.headerSection}>
              <View style={styles.titleContainer}>
                <View style={styles.iconContainer}>
                  <Ionicons 
                    name={employee ? "pencil" : "person-add"} 
                    size={24} 
                    color="#3B82F6" 
                  />
                </View>
                <View>
                  <Text style={[styles.title, { fontSize: responsive.fontSize.title }]}>
                    {employee ? 'Edit Employee' : 'Add New Employee'}
                  </Text>
                  <Text style={[styles.subtitle, { fontSize: responsive.fontSize.subtitle }]}>
                    {employee ? 'Update employee information' : 'Fill in the employee details'}
                  </Text>
                </View>
              </View>
            </View>

            {/* Form Fields */}
            <View style={styles.formSection}>
              {renderInput('name', 'Full Name', {
                placeholder: 'Enter full name',
                icon: 'person-outline'
              })}

              {renderInput('employeeId', 'Employee ID', {
                placeholder: 'EMP001',
                autoCapitalize: 'characters',
                icon: 'card-outline'
              })}

              {renderInput('position', 'Position', {
                placeholder: 'Senior Engineer',
                icon: 'briefcase-outline'
              })}

              {renderInput('department', 'Department', {
                placeholder: 'Engineering',
                icon: 'business-outline'
              })}

              {renderInput('email', 'Email Address', {
                placeholder: 'john.doe@company.com',
                keyboardType: 'email-address',
                autoCapitalize: 'none',
                icon: 'mail-outline'
              })}

              {renderInput('phone', 'Phone Number', {
                placeholder: '+91 98765 43210',
                keyboardType: 'phone-pad',
                icon: 'call-outline'
              })}

              {renderStatusToggle()}
            </View>

            {/* Action Buttons */}
            <View style={styles.buttonSection}>
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={() => navigation.goBack()}
                activeOpacity={0.9}
              >
                <Ionicons name="close" size={18} color="#6B7280" />
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, styles.saveButton, isLoading && styles.buttonDisabled]}
                onPress={handleSave}
                disabled={isLoading}
                activeOpacity={0.9}
              >
                {isLoading ? (
                  <Text style={styles.saveButtonText}>Saving...</Text>
                ) : (
                  <>
                    <Ionicons name="checkmark" size={18} color="#FFFFFF" />
                    <Text style={styles.saveButtonText}>
                      {employee ? 'Update' : 'Create'}
                    </Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </Animated.View>
    </KeyboardAvoidingView>
  )
}

export default EmployeeEditScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  contentContainer: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },

  // Glass Card Effect
  glassCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 24,
    padding: 24,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.1,
    shadowRadius: 24,
    elevation: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.8)',
  },

  // Header Section
  headerSection: {
    marginBottom: 32,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(226, 232, 240, 0.6)',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  subtitle: {
    color: '#64748B',
    fontWeight: '500',
  },

  // Form Section
  formSection: {
    marginBottom: 32,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontWeight: '600',
    color: '#374151',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    paddingHorizontal: 18,
    transition: 'all 0.2s ease',
  },
  inputFocused: {
    borderColor: '#3B82F6',
    backgroundColor: '#FAFBFF',
    shadowColor: '#3B82F6',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  inputFilled: {
    borderColor: '#059669',
    backgroundColor: '#F0FDF4',
  },
  inputError: {
    borderColor: '#EF4444',
    backgroundColor: '#FEF2F2',
  },
  inputIcon: {
    marginRight: 14,
  },
  textInput: {
    flex: 1,
    color: '#1F2937',
    fontWeight: '500',
  },
  multilineInput: {
    textAlignVertical: 'top',
    paddingVertical: 14,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 6,
  },
  errorText: {
    fontSize: 12,
    color: '#EF4444',
    fontWeight: '500',
  },

  // Status Toggle
  statusContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  statusButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    gap: 10,
    flex: 1,
    transition: 'all 0.2s ease',
  },
  statusActive: {
    backgroundColor: '#059669',
    borderColor: '#059669',
    shadowColor: '#059669',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  statusInactive: {
    backgroundColor: '#EF4444',
    borderColor: '#EF4444',
    shadowColor: '#EF4444',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  statusActiveText: {
    color: '#FFFFFF',
  },
  statusInactiveText: {
    color: '#FFFFFF',
  },

  // Button Section
  buttonSection: {
    flexDirection: 'row',
    gap: 16,
    paddingTop: 8,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 16,
    gap: 10,
    flex: 1,
    transition: 'all 0.2s ease',
  },
  cancelButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  saveButton: {
    backgroundColor: '#3B82F6',
    shadowColor: '#3B82F6',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
})
