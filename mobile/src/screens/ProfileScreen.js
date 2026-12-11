import { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image, Modal, TextInput, Switch, Alert, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { updateProfile } from "../api/authService";
import { sendFeedback } from "../api/feedbackService";

export default function ProfileScreen({ navigation }) {
  const { user, logout, updateName, avatar, setAvatar } = useAuth();
  const { theme, isDark, toggleTheme } = useTheme();
  const { lang, toggleLanguage, t } = useLanguage();

  const [nameModal, setNameModal] = useState(false);
  const [newName, setNewName] = useState(user?.name || "");
  const [feedbackModal, setFeedbackModal] = useState(false);
  const [feedbackText, setFeedbackText] = useState("");
  const [saving, setSaving] = useState(false);

  const pickAvatar = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return Alert.alert("Permission needed", "Allow photo access to set a profile picture.");
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.6, allowsEditing: true, aspect: [1, 1] });
    if (!result.canceled) await setAvatar(result.assets[0].uri);
  };

  const saveName = async () => {
    if (!newName.trim()) return Alert.alert("Name required");
    setSaving(true);
    try {
      await updateProfile({ name: newName.trim() });
      await updateName(newName.trim());
      setNameModal(false);
    } catch (err) {
      Alert.alert("Error", err.response?.data?.message || "Could not update name.");
    } finally {
      setSaving(false);
    }
  };

  const submitFeedback = async () => {
    if (!feedbackText.trim()) return Alert.alert("Write something first");
    setSaving(true);
    try {
      await sendFeedback(feedbackText.trim());
      setFeedbackModal(false);
      setFeedbackText("");
      Alert.alert("Thank you!", "Your comment has been sent.");
    } catch (err) {
      Alert.alert("Error", err.response?.data?.message || "Could not send comment.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView
  style={{ flex: 1, backgroundColor: theme.ivory }}
  contentContainerStyle={[styles.container, { paddingBottom: 40 }]}
>
      <TouchableOpacity onPress={pickAvatar} style={[styles.avatar, { backgroundColor: theme.burgundy }]}>
        {avatar ? <Image source={{ uri: avatar }} style={styles.avatarImg} /> : <Text style={styles.avatarText}>{user?.name?.[0]?.toUpperCase()}</Text>}
        <View style={styles.avatarEdit}>
          <Ionicons name="pencil" size={12} color={theme.burgundy} />
        </View>
      </TouchableOpacity>

      <Text style={[styles.name, { color: theme.text }]}>{user?.name}</Text>
      <Text style={[styles.role, { color: theme.gold }]}>{user?.role === "admin" ? t("administrator") : t("customer")}</Text>

      <TouchableOpacity style={[styles.item, { backgroundColor: theme.white, borderColor: theme.border }]} onPress={() => setNameModal(true)}>
        <View style={styles.rowLeft}>
          <Ionicons name="pencil-outline" size={18} color={theme.gold} style={styles.rowIcon} />
          <Text style={{ color: theme.text }}>{t("editName")}</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.item, { backgroundColor: theme.white, borderColor: theme.border }]} onPress={() => navigation.navigate("Favorites")}>
        <View style={styles.rowLeft}>
          <Ionicons name="heart-outline" size={18} color={theme.gold} style={styles.rowIcon} />
          <Text style={{ color: theme.text }}>{t("myFavorites")}</Text>
        </View>
      </TouchableOpacity>

      <View style={[styles.item, styles.rowItem, { backgroundColor: theme.white, borderColor: theme.border }]}>
        <View style={styles.rowLeft}>
          <Ionicons name="moon-outline" size={18} color={theme.gold} style={styles.rowIcon} />
          <Text style={{ color: theme.text }}>{t("darkMode")}</Text>
        </View>
        <Switch value={isDark} onValueChange={toggleTheme} trackColor={{ true: theme.burgundy }} />
      </View>

      <TouchableOpacity style={[styles.item, styles.rowItem, { backgroundColor: theme.white, borderColor: theme.border }]} onPress={toggleLanguage}>
        <View style={styles.rowLeft}>
          <Ionicons name="language-outline" size={18} color={theme.gold} style={styles.rowIcon} />
          <Text style={{ color: theme.text }}>{t("language")}</Text>
        </View>
        <Text style={{ color: theme.muted }}>{lang === "en" ? "English" : "Français"}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.item, { backgroundColor: theme.white, borderColor: theme.border }]} onPress={() => setFeedbackModal(true)}>
        <View style={styles.rowLeft}>
          <Ionicons name="chatbubble-outline" size={18} color={theme.gold} style={styles.rowIcon} />
          <Text style={{ color: theme.text }}>{t("sendComment")}</Text>
        </View>
      </TouchableOpacity>

      {user?.role === "admin" && (
        <View style={styles.adminNote}>
          <Text style={styles.adminNoteText}>You have administrator access: you can add, edit and delete products from the Shop tab.</Text>
        </View>
      )}

      <TouchableOpacity style={[styles.logoutBtn, { backgroundColor: theme.burgundy }]} onPress={logout}>
        <Text style={styles.logoutText}>{t("logout")}</Text>
      </TouchableOpacity>

      <Modal visible={nameModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalBox, { backgroundColor: theme.white }]}>
            <Text style={[styles.modalTitle, { color: theme.burgundy }]}>{t("editName")}</Text>
            <TextInput style={[styles.input, { borderColor: theme.border }]} value={newName} onChangeText={setNewName} />
            <TouchableOpacity style={[styles.modalBtn, { backgroundColor: theme.burgundy }]} onPress={saveName} disabled={saving}>
              <Text style={styles.modalBtnText}>{saving ? "Saving..." : "Save"}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setNameModal(false)}><Text style={styles.cancel}>Cancel</Text></TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={feedbackModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalBox, { backgroundColor: theme.white }]}>
            <Text style={[styles.modalTitle, { color: theme.burgundy }]}>{t("sendComment")}</Text>
            <TextInput style={[styles.input, { borderColor: theme.border, height: 90 }]} value={feedbackText} onChangeText={setFeedbackText} multiline placeholder="Write your comment..." />
            <TouchableOpacity style={[styles.modalBtn, { backgroundColor: theme.burgundy }]} onPress={submitFeedback} disabled={saving}>
              <Text style={styles.modalBtnText}>{saving ? "Sending..." : "Send"}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setFeedbackModal(false)}><Text style={styles.cancel}>Cancel</Text></TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 60, alignItems: "center" },
  avatar: { width: 84, height: 84, borderRadius: 42, justifyContent: "center", alignItems: "center", marginBottom: 12, overflow: "hidden" },
  avatarImg: { width: "100%", height: "100%" },
  avatarText: { color: "#fff", fontSize: 32, fontWeight: "700" },
  avatarEdit: { position: "absolute", bottom: 0, right: 0, backgroundColor: "#fff", borderRadius: 10, padding: 4 },
  name: { fontSize: 20, fontWeight: "700" },
  role: { fontWeight: "600", marginBottom: 24 },
  item: { width: "100%", borderRadius: 12, padding: 16, marginBottom: 10, borderWidth: 1 },
  rowItem: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  rowLeft: { flexDirection: "row", alignItems: "center" },
  rowIcon: { marginRight: 10 },
  adminNote: { backgroundColor: "#fff3e0", borderRadius: 12, padding: 14, marginBottom: 20, width: "100%" },
  adminNoteText: { color: "#4e1226", fontSize: 13, textAlign: "center" },
  logoutBtn: { borderRadius: 30, padding: 14, width: "100%", alignItems: "center", marginTop: 10 },
  logoutText: { color: "#fff", fontWeight: "700" },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", padding: 24 },
  modalBox: { borderRadius: 16, padding: 20 },
  modalTitle: { fontWeight: "700", fontSize: 16, marginBottom: 12, textAlign: "center" },
  input: { borderWidth: 1, borderRadius: 10, padding: 10, marginBottom: 14 },
  modalBtn: { borderRadius: 24, padding: 12, alignItems: "center" },
  modalBtnText: { color: "#fff", fontWeight: "700" },
  cancel: { textAlign: "center", marginTop: 10, color: "#888" },
});
