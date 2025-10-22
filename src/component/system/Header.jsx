import React from "react";
import {
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    Image,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const Header = ({
  companyName = "P&G Geohazard Solutions",
  systemName = "From Survey, Design to Turnkey Execution",
  notificationCount = 3,
  onNotificationPress,
  onProfilePress,
}) => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.content}>
        <View style={styles.leftSection}>
          <View style={styles.brandLogo}>
            <Image 
              source={require('../../assets/logo.png')} 
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>
          <View style={styles.titleGroup}>
            <Text style={styles.primaryTitle} numberOfLines={1}>
              {companyName}
            </Text>
            <Text style={styles.subtitle} numberOfLines={1}>
              {systemName}
            </Text>
          </View>
        </View>

        <View style={styles.actionBar}>
          <TouchableOpacity 
            style={styles.notificationBtn}
            onPress={onNotificationPress}
            activeOpacity={0.75}
          >
            <Icon name="bell-outline" size={20} color="#555" />
            {notificationCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {notificationCount > 9 ? '9+' : notificationCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.profileBtn}
            onPress={onProfilePress}
            activeOpacity={0.75}
          >
            <Icon name="account-circle" size={28} color="#ffffffff" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: "#fafafa",
    paddingTop: Platform.OS === "ios" ? 0 : 10,
    paddingBottom: 15,
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#e8e8e8",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 50,
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  brandLogo: {
    width: 38,
    height: 38,
    backgroundColor: "#ffffff", // Changed to white for better logo visibility
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#e0e0e0", // Added subtle border
  },
  logoImage: {
    width: 32,
    height: 32,
  },
  titleGroup: {
    flex: 1,
  },
  primaryTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 12,
    color: "#777",
    fontWeight: "400",
  },
  actionBar: {
    flexDirection: "row",
    alignItems: "center",
  },
  notificationBtn: {
    position: "relative",
    padding: 8,
    marginRight: 10,
  },
  badge: {
    position: "absolute",
    top: 3,
    right: 3,
    backgroundColor: "#FF6B6B",
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#fafafa",
  },
  badgeText: {
    color: "white",
    fontSize: 9,
    fontWeight: "bold",
  },
  profileBtn: {
    padding: 4,
  },
});

export default Header;
