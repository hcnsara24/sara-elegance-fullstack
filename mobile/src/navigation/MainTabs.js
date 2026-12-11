import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import HomeScreen from "../screens/HomeScreen";
import ShopStack from "./ShopStack";
import CartScreen from "../screens/CartScreen";
import ProfileScreen from "../screens/ProfileScreen";
import FavoritesScreen from "../screens/FavoritesScreen";

const Tab = createBottomTabNavigator();
const ProfileStackNav = createNativeStackNavigator();

const icons = { Home: "home-outline", Shop: "bag-outline", Cart: "cart-outline", Profile: "person-outline" };
const labelKeys = { Home: "home", Shop: "shop", Cart: "cart", Profile: "profile" };

function ProfileStack() {
  return (
    <ProfileStackNav.Navigator screenOptions={{ headerShown: false }}>
      <ProfileStackNav.Screen name="ProfileMain" component={ProfileScreen} />
      <ProfileStackNav.Screen name="Favorites" component={FavoritesScreen} />
    </ProfileStackNav.Navigator>
  );
}

export default function MainTabs() {
  const { theme } = useTheme();
  const { t } = useLanguage();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.burgundy,
        tabBarInactiveTintColor: theme.gold,
        tabBarStyle: { backgroundColor: theme.white, borderTopColor: theme.border },
        tabBarLabel: t(labelKeys[route.name]),
        tabBarIcon: ({ color, size, focused }) => (
          <Ionicons name={focused ? icons[route.name].replace("-outline", "") : icons[route.name]} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Shop" component={ShopStack} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Profile" component={ProfileStack} />
    </Tab.Navigator>
  );
}
