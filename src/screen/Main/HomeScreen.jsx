import React, { useState } from "react";
import {
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import Header from "../../component/system/Header";

const { width } = Dimensions.get("window");



const HomeScreen = ({ navigation }) => {
  const [activeCard, setActiveCard] = useState(null);

  const actionCards = [
    {
      id: "attendance",
      title: "Employee Attendance",
      subtitle: "Track & manage staff attendance",
      icon: "clock-check-outline",
      count: "142 Active",
      iconColor: "#3B82F6",
      iconBg: "#EFF6FF",
    },
    {
      id: "work-update",
      title: "Work Update",
      subtitle: "Real-time project updates & progress",
      icon: "clipboard-check-outline",
      count: "28 Updates",
      iconColor: "#ec0909ff",
      iconBg: "#EFF6FF",
    },
    {
      id: "stock",
      title: "Stock Management",
      subtitle: "Inventory levels & alerts system",
      icon: "package-variant",
      count: "1,250 Items",
      iconColor: "#1eb300ff",
      iconBg: "#EFF6FF",
    },
    {
      id: "purchase",
      title: "Product Purchase",
      subtitle: "Procurement orders & supplier management",
      icon: "cart-outline",
      count: "34 Orders",
      iconColor: "#ff008cff",
      iconBg: "#EFF6FF",
    },
    {
      id: "purchase",
      title: "Product Purchase",
      subtitle: "Procurement orders & supplier management",
      icon: "cart-outline",
      count: "34 Orders",
      iconColor: "#85ae00ff",
      iconBg: "#EFF6FF",
    }
  ];

  const action = (item) => {
    setActiveCard(activeCard === item.id ? null : item.id);

    switch (item.id) {
      case "attendance":
        console.log("Navigating to AttendanceScreen");
        navigation.navigate('EmployeeDasScreen'); // React Navigation
        console.log("Navigation attempted");
        break;
      case "work-update":
        navigation.navigate('WorkUpdateScreen');
        break;
      case "stock":
        navigation.navigate('StockScreen');
        break;
      case "purchase":
        navigation.navigate('PurchaseScreen');
        break;
      default:
        break;
    }
  };

  const renderActionCard = (item) => (
    <TouchableOpacity
      key={item.id}
      style={[styles.actionCard, activeCard === item.id && styles.activeCard]}
      onPress={() => action(item)}
      activeOpacity={0.7}
    >
      <View style={styles.cardContainer}>
        <View style={styles.cardHeader}>
          <View style={[styles.cardIconContainer, { backgroundColor: item.iconBg }]}>
            <Icon name={item.icon} size={28} color={item.iconColor} />
          </View>
          <View style={styles.cardBadge}>
            <Text style={styles.badgeText}>{item.count}</Text>
          </View>
        </View>

        <View style={styles.cardContent}>
          <Text style={styles.cardTitle} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={styles.cardSubtitle} numberOfLines={2}>
            {item.subtitle}
          </Text>
        </View>

        <View style={styles.cardFooter}>
          <View style={styles.actionButton}>
            <Text style={styles.actionButtonText}>Open Module</Text>
            <Icon name="arrow-right" size={16} color="#3B82F6" />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  // Custom Header Component (since Header import was removed)


  return (
    <View style={styles.container}>


      <Header />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>Dashboard</Text>
          <Text style={styles.welcomeSubtitle}>
            Business management overview
          </Text>
        </View>

        <View style={styles.actionsSection}>
          <View style={styles.actionsGrid}>
            {actionCards.map(renderActionCard)}
          </View>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#F9FAFB" 
  },
  
  // Header Styles
  header: {
    backgroundColor: "#FFFFFF",
    paddingTop: Platform.OS === "ios" ? 0 : 12,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    minWidth: 0,
  },
  logoContainer: { 
    marginRight: 12,
    backgroundColor: "#EFF6FF",
    width: 44,
    height: 44,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#DBEAFE",
  },
  logoText: { 
    fontSize: 16, 
    fontWeight: "700", 
    color: "#1E40AF",
    letterSpacing: 0.5,
  },
  headerTextContainer: { 
    flex: 1, 
    minWidth: 0 
  },
  companyName: { 
    fontSize: 18, 
    fontWeight: "600", 
    color: "#111827",
  },
  systemName: { 
    fontSize: 12, 
    color: "#6B7280", 
    marginTop: 2,
  },
  headerRight: { 
    flexDirection: "row", 
    alignItems: "center" 
  },
  headerButton: { 
    position: "relative", 
    padding: 8, 
    marginRight: 12,
  },
  notificationBadge: {
    position: "absolute",
    top: 0,
    right: 0,
    backgroundColor: "#DC2626",
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  notificationCount: { 
    color: "#FFFFFF", 
    fontSize: 10, 
    fontWeight: "600" 
  },
  profileButton: { 
    padding: 8,
    backgroundColor: "#EFF6FF",
    borderRadius: 8,
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#DBEAFE",
  },

  // Content Styles
  content: { flex: 1 },
  welcomeSection: { 
    paddingHorizontal: 20, 
    paddingTop: 24, 
    paddingBottom: 16 
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  welcomeSubtitle: { 
    fontSize: 14, 
    color: "#6B7280" 
  },

  // Actions Section
  actionsSection: { 
    paddingHorizontal: 20, 
    paddingTop: 16 
  },
  actionsGrid: { 
    flexDirection: "row", 
    flexWrap: "wrap", 
    gap: 12 
  },

  // Action Cards
  actionCard: {
    width: (width - 52) / 2,
    marginBottom: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  activeCard: { 
    backgroundColor: "#F9FAFB",
    borderColor: "#3B82F6",
  },
  cardContainer: {
    padding: 16,
    minHeight: 180,
    justifyContent: "space-between",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  cardIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  cardBadge: { 
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: { 
    color: "#475569", 
    fontSize: 11, 
    fontWeight: "500" 
  },
  cardContent: { 
    marginBottom: 12,
    minHeight: 50,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 6,
    lineHeight: 18,
  },
  cardSubtitle: { 
    fontSize: 12, 
    color: "#6B7280", 
    lineHeight: 16 
  },
  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    paddingTop: 12,
  },
  actionButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F0F9FF",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#E0F2FE",
  },
  actionButtonText: {
    color: "#1E40AF",
    fontSize: 12,
    fontWeight: "500",
  },

  bottomSpacing: { height: 32 },
});

export default HomeScreen;
