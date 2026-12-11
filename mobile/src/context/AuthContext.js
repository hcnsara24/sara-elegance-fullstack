import { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [avatar, setAvatarState] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const start = Date.now();
      const token = await AsyncStorage.getItem("token");
      const userName = await AsyncStorage.getItem("userName");
      const userRole = await AsyncStorage.getItem("userRole");
      const savedAvatar = await AsyncStorage.getItem("userAvatar");
      if (token && userName) setUser({ name: userName, role: userRole || "customer" });
      if (savedAvatar) setAvatarState(savedAvatar);

      const elapsed = Date.now() - start;
      const minSplash = 2500; // minimum 2.5s splash
      setTimeout(() => setLoading(false), Math.max(0, minSplash - elapsed));
    })();
  }, []);

  const login = async (token, name, role) => {
    await AsyncStorage.setItem("token", token);
    await AsyncStorage.setItem("userName", name);
    await AsyncStorage.setItem("userRole", role);
    setUser({ name, role });
  };

  const logout = async () => {
    await AsyncStorage.multiRemove(["token", "userName", "userRole"]);
    setUser(null);
  };

  const updateName = async (newName) => {
    await AsyncStorage.setItem("userName", newName);
    setUser((prev) => (prev ? { ...prev, name: newName } : prev));
  };

  const setAvatar = async (uri) => {
    await AsyncStorage.setItem("userAvatar", uri);
    setAvatarState(uri);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateName, avatar, setAvatar }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
