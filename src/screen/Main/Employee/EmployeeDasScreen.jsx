import React, { useState, useEffect } from 'react';
import {
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Header from '../../../component/system/Header';

const { width, height } = Dimensions.get('window');

const EmployeeDasScreen = ({ navigation }) => {
  const [selectedCard, setSelectedCard] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  // Simple entrance effect
  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  const stats = {
    todayPresent: 47,
    totalEmployees: 54,
    onTime: 42,
    lateArrivals: 5,
    attendanceRate: 87,
  };

  const menuItems = [
    {
      id: 1,
      title: 'Today Present',
      subtitle: `${stats.todayPresent} employees`,
      count: stats.todayPresent,
      iconName: 'account-check',
      iconLibrary: 'MaterialCommunityIcons',
      color: '#3B82F6',
      lightColor: '#FFFFFF',
      route: 'EmployeeList',
    },
    {
      id: 2,
      title: 'Total Staff',
      subtitle: `${stats.totalEmployees} active`,
      count: stats.totalEmployees,
      iconName: 'group',
      iconLibrary: 'MaterialIcons',
      color: '#10B981',
      lightColor: '#FFFFFF',
      route: 'TotalEmployees',
    },
    {
      id: 3,
      title: 'Add Employee',
      subtitle: 'Quick registration',
      count: '+',
      iconName: 'user-plus',
      iconLibrary: 'FontAwesome',
      color: '#6366F1',
      lightColor: '#FFFFFF',
      route: 'AddEmployee',
    },
    {
      id: 4,
      title: 'Manage Staff',
      subtitle: 'Edit employee data',
      count: '#',
      iconName: 'people',
      iconLibrary: 'Ionicons',
      color: '#8B5CF6',
      lightColor: '#FFFFFF',
      route: 'EmployeeListView',
    },
  ];

  const handleCardPress = (route, cardId) => {
    setSelectedCard(cardId);
    
    setTimeout(() => {
      setSelectedCard(null);
      console.log(`Navigate to ${route}`);
       navigation.navigate(route);
    }, 200);
  };

  const renderIcon = (iconLibrary, iconName, size, color) => {
    switch (iconLibrary) {
      case 'MaterialCommunityIcons':
        return <Icon name={iconName} size={size} color={color} />;
      case 'MaterialIcons':
        return <MaterialIcons name={iconName} size={size} color={color} />;
      case 'FontAwesome':
        return <FontAwesome name={iconName} size={size} color={color} />;
      case 'Ionicons':
        return <Ionicons name={iconName} size={size} color={color} />;
      default:
        return <Icon name={iconName} size={size} color={color} />;
    }
  };

  const CardItem = ({ item, index }) => {
    const isSelected = selectedCard === item.id;
    
    return (
      <TouchableOpacity
        style={[
          styles.card,
          isVisible && styles.cardVisible,
          isSelected && styles.cardPressed,
          { 
            backgroundColor: item.lightColor,
            transform: [{ scale: isSelected ? 0.95 : 1 }],
            shadowColor: item.color,
          }
        ]}
        onPress={() => handleCardPress(item.route, item.id)}
        activeOpacity={0.9}
      >
        {/* Card Header */}
        <View style={styles.cardHeader}>
          <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
            {renderIcon(item.iconLibrary, item.iconName, 22, '#FFFFFF')}
          </View>
          <Text style={[styles.countText, { color: item.color }]}>
            {item.count}
          </Text>
        </View>
        
        {/* Card Content */}
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
          
          {/* Status indicator */}
          <View style={[styles.statusDot, { backgroundColor: item.color }]} />
        </View>
        
        {/* Card Footer */}
        <View style={styles.cardFooter}>
          <View style={[styles.arrowContainer, { backgroundColor: item.color + '15' }]}>
            <MaterialIcons 
              name="arrow-forward-ios" 
              size={14} 
              color={item.color} 
            />
          </View>
        </View>
        
        {/* Hover effect overlay */}
        {isSelected && (
          <View style={[styles.hoverOverlay, { backgroundColor: item.color + '10' }]} />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      
      <Header />

      {/* Stats Panel */}
      <View style={[styles.statsPanel, isVisible && styles.statsPanelVisible]}>
        
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <View style={[styles.statIconContainer, { backgroundColor: '#10B98115' }]}>
              <Icon name="clock-check-outline" size={16} color="#10B981" />
            </View>
            <Text style={[styles.statNumber, { color: '#10B981' }]}>{stats.onTime}</Text>
            <Text style={styles.statLabel}>On Time</Text>
          </View>
          
          <View style={styles.statDivider} />
          
          <View style={styles.statItem}>
            <View style={[styles.statIconContainer, { backgroundColor: '#EF444415' }]}>
              <Icon name="clock-alert-outline" size={16} color="#EF4444" />
            </View>
            <Text style={[styles.statNumber, { color: '#EF4444' }]}>{stats.lateArrivals}</Text>
            <Text style={styles.statLabel}>Late</Text>
          </View>
          
          <View style={styles.statDivider} />
          
          <View style={styles.statItem}>
            <View style={[styles.statIconContainer, { backgroundColor: '#3B82F615' }]}>
              <FontAwesome name="line-chart" size={16} color="#3B82F6" />
            </View>
            <Text style={[styles.statNumber, { color: '#3B82F6' }]}>{stats.attendanceRate}%</Text>
            <Text style={styles.statLabel}>Rate</Text>
          </View>
        </View>
      </View>

      {/* Main Content */}
      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={[styles.sectionHeader, isVisible && styles.sectionHeaderVisible]}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <TouchableOpacity style={styles.moreButton}>
            <MaterialIcons name="more-horiz" size={20} color="#64748B" />
          </TouchableOpacity>
        </View>
        
        {/* Cards Grid */}
        <View style={styles.cardsGrid}>
          {menuItems.map((item, index) => (
            <CardItem key={item.id} item={item} index={index} />
          ))}
        </View>
        
       
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: '#0F172A',
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
    paddingBottom: 20,
    paddingHorizontal: 20,
    opacity: 0,
    transform: [{ translateY: -20 }],
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  headerVisible: {
    opacity: 1,
    transform: [{ translateY: 0 }],
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  logoContainer: {
    width: 40,
    height: 40,
    backgroundColor: '#1E293B',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 2,
    fontWeight: '500',
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsPanel: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    borderRadius: 16,
    padding: 20,
    opacity: 0,
    transform: [{ translateY: 20 }],
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  statsPanelVisible: {
    opacity: 1,
    transform: [{ translateY: 0 }],
  },
  statsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  statsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10B98110',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  liveDot: {
    width: 6,
    height: 6,
    backgroundColor: '#10B981',
    borderRadius: 3,
    marginRight: 4,
  },
  liveText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#10B981',
    letterSpacing: 1,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#E2E8F0',
    marginHorizontal: 16,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 8,
    opacity: 0,
    transform: [{ translateY: 10 }],
  },
  sectionHeaderVisible: {
    opacity: 1,
    transform: [{ translateY: 0 }],
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
  },
  moreButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  card: {
    width: (width - 48) / 2,
    marginBottom: 16,
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    position: 'relative',
    overflow: 'hidden',
    opacity: 0,
    transform: [{ translateY: 20 }, { scale: 0.95 }],
  },
  cardVisible: {
    opacity: 1,
    transform: [{ translateY: 0 }, { scale: 1 }],
  },
  cardPressed: {
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 6,
  },
  hoverOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  countText: {
    fontSize: 24,
    fontWeight: '900',
  },
  cardContent: {
    marginBottom: 12,
    position: 'relative',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  statusDot: {
    position: 'absolute',
    right: 0,
    top: 6,
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  cardFooter: {
    alignItems: 'flex-end',
  },
  arrowContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activitySection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    opacity: 0,
    transform: [{ translateY: 20 }],
  },
  activitySectionVisible: {
    opacity: 1,
    transform: [{ translateY: 0 }],
  },
  activityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3B82F610',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  viewAllText: {
    fontSize: 12,
    color: '#3B82F6',
    fontWeight: '600',
    marginRight: 4,
  },
  activityList: {
    gap: 12,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityText: {
    fontSize: 14,
    color: '#0F172A',
    fontWeight: '600',
    marginBottom: 2,
  },
  activityTime: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  activityIndicator: {
    width: 6,
    height: 6,
    backgroundColor: '#E2E8F0',
    borderRadius: 3,
  },
});

export default EmployeeDasScreen;
