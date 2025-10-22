import { StyleSheet, Text, View, TouchableOpacity, FlatList, TextInput, useWindowDimensions } from 'react-native'
import React, { useState } from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons'
import Header from '../../../component/system/Header'

const EmployeeList = ({navigation}) => {
  const { width } = useWindowDimensions()
  const isTablet = width > 768

  const [employees, setEmployees] = useState([
    {
      id: '1',
      name: 'John Smith',
      position: 'Senior Engineer',
      department: 'Engineering',
      email: 'john.smith@company.com',
      phone: '+91 98765 43210',
      employeeId: 'EMP001',
      status: 'Active'
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      position: 'Product Manager',
      department: 'Product',
      email: 'sarah.johnson@company.com',
      phone: '+91 98765 43211',
      employeeId: 'EMP002',
      status: 'Active'
    },
    {
      id: '3',
      name: 'Michael Chen',
      position: 'UI/UX Designer',
      department: 'Design',
      email: 'michael.chen@company.com',
      phone: '+91 98765 43212',
      employeeId: 'EMP003',
      status: 'Inactive'
    },
    {
      id: '4',
      name: 'Emily Davis',
      position: 'HR Manager',
      department: 'Human Resources',
      email: 'emily.davis@company.com',
      phone: '+91 98765 43213',
      employeeId: 'EMP004',
      status: 'Active'
    }
  ])

  const [searchQuery, setSearchQuery] = useState('')

  const handleEdit = (employeeId) => {
    console.log('Edit employee:', employeeId)


    navigation.navigate('EmployeeEditScreen', {
      employee: employeeId, // or just employeeId
    });
  }

  const handleDelete = (employeeId) => {
    console.log('Delete employee:', employeeId)
  }

  const filteredEmployees = employees.filter(employee =>
    employee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    employee.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
    employee.position.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getResponsiveStyles = () => ({
    cardPadding: isTablet ? 24 : 16,
    fontSize: {
      name: isTablet ? 20 : 18,
      position: isTablet ? 16 : 14,
      details: isTablet ? 15 : 13,
    },
    avatarSize: isTablet ? 60 : 50,
    iconSize: isTablet ? 20 : 16,
    spacing: isTablet ? 20 : 16,
  })

  const responsive = getResponsiveStyles()

  const renderEmployeeCard = ({ item }) => (
    <View style={[styles.employeeCard, { padding: responsive.cardPadding }]}>
      {/* Header */}
      <View style={styles.cardHeader}>
        <View style={styles.employeeInfo}>
          <View style={[styles.avatarContainer, { 
            width: responsive.avatarSize, 
            height: responsive.avatarSize,
            borderRadius: responsive.avatarSize / 2 
          }]}>
            <Text style={[styles.avatarText, { fontSize: responsive.fontSize.position }]}>
              {item.name.split(' ').map(n => n[0]).join('')}
            </Text>
          </View>
          
          <View style={styles.basicInfo}>
            <Text style={[styles.employeeName, { fontSize: responsive.fontSize.name }]}>
              {item.name}
            </Text>
            <Text style={[styles.employeeId, { fontSize: responsive.fontSize.details }]}>
              {item.employeeId}
            </Text>
            <View style={[styles.statusBadge, 
              item.status === 'Active' ? styles.activeStatus : styles.inactiveStatus]}>
              <View style={[styles.statusDot, 
                item.status === 'Active' ? styles.activeDot : styles.inactiveDot]} />
              <Text style={[styles.statusText, { fontSize: responsive.fontSize.details - 1 }]}>
                {item.status}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => handleEdit(item.id)}
            activeOpacity={0.7}
          >
            <Ionicons name="pencil" size={responsive.iconSize} color="#2563EB" />
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.actionButton, styles.deleteButton]}
            onPress={() => handleDelete(item.id)}
            activeOpacity={0.7}
          >
            <Ionicons name="trash" size={responsive.iconSize} color="#DC2626" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Details */}
      <View style={styles.cardBody}>
        <View style={styles.detailRow}>
          <View style={styles.detailItem}>
            <Ionicons name="briefcase" size={14} color="#6B7280" />
            <Text style={[styles.detailText, { fontSize: responsive.fontSize.details }]}>
              {item.position}
            </Text>
          </View>
        </View>

        <View style={styles.detailRow}>
          <View style={styles.detailItem}>
            <Ionicons name="business" size={14} color="#6B7280" />
            <Text style={[styles.detailText, { fontSize: responsive.fontSize.details }]}>
              {item.department}
            </Text>
          </View>
        </View>

        <View style={styles.detailRow}>
          <View style={styles.detailItem}>
            <Ionicons name="mail" size={14} color="#6B7280" />
            <Text style={[styles.detailText, { fontSize: responsive.fontSize.details }]} numberOfLines={1}>
              {item.email}
            </Text>
          </View>
        </View>

        <View style={styles.detailRow}>
          <View style={styles.detailItem}>
            <Ionicons name="call" size={14} color="#6B7280" />
            <Text style={[styles.detailText, { fontSize: responsive.fontSize.details }]}>
              {item.phone}
            </Text>
          </View>
        </View>
      </View>
    </View>
  )

  return (
    <View style={styles.container}>
      <Header />
      
      {/* Search */}
      <View style={[styles.searchSection, { paddingHorizontal: responsive.spacing }]}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={18} color="#9CA3AF" />
          <TextInput
            style={[styles.searchInput, { fontSize: responsive.fontSize.details + 1 }]}
            placeholder="Search employees..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')} activeOpacity={0.7}>
              <Ionicons name="close-circle" size={18} color="#9CA3AF" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* List */}
      <FlatList
        data={filteredEmployees}
        renderItem={renderEmployeeCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.listContainer, { 
          paddingHorizontal: responsive.spacing,
          paddingBottom: responsive.spacing * 2 
        }]}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      />
    </View>
  )
}

export default EmployeeList

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  
  // Search Section
  searchSection: {
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    color: '#1F2937',
    fontWeight: '500',
  },

  // List
  listContainer: {
    paddingTop: 16,
  },

  // Employee Card
  employeeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#1E293B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  // Card Header
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  employeeInfo: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'flex-start',
  },
  avatarContainer: {
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  basicInfo: {
    flex: 1,
  },
  employeeName: {
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 2,
    letterSpacing: -0.3,
  },
  employeeId: {
    color: '#64748B',
    fontWeight: '500',
    marginBottom: 8,
  },

  // Status Badge
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: 'flex-start',
    gap: 4,
  },
  activeStatus: {
    backgroundColor: '#ECFDF5',
  },
  inactiveStatus: {
    backgroundColor: '#FEF2F2',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  activeDot: {
    backgroundColor: '#10B981',
  },
  inactiveDot: {
    backgroundColor: '#EF4444',
  },
  statusText: {
    fontWeight: '600',
    color: '#374151',
  },

  // Action Buttons
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  deleteButton: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
  },

  // Card Body
  cardBody: {
    gap: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 10,
  },
  detailText: {
    color: '#374151',
    fontWeight: '500',
    flex: 1,
  },
})
