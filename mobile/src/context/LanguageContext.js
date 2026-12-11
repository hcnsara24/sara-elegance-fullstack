import { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const translations = {
  en: {
    home: "Home", shop: "Shop", cart: "Cart", profile: "Profile",
    ourCollection: "Our Collection", searchPlaceholder: "Search a product...",
    sortBy: "Sort by", priceLowHigh: "Price: low to high", priceHighLow: "Price: high to low", nameAZ: "Name A-Z",
    addProductBtn: "+ Add product", cancel: "Cancel", create: "Create",
    loadingProducts: "Loading products...", noProductFound: "No product found.",
    viewDetails: "View details", addToCartBtn: "Add to cart",
    yourCart: "Your Cart", checkoutBtn: "Checkout", clearCartBtn: "Clear cart", cartEmpty: "Your cart is empty.",
    quantityLabel: "Quantity", totalLabel: "Total",
    edit: "Edit", delete: "Delete", save: "Save",
    myFavorites: "My Favorites", favoritesEmptyText: "No favorites yet.",
    administrator: "Administrator", customer: "Customer",
    editName: "Edit name", darkMode: "Dark mode", language: "Language", sendComment: "Send a comment", logout: "Log out",
  },
  fr: {
    home: "Accueil", shop: "Boutique", cart: "Panier", profile: "Profil",
    ourCollection: "Notre Collection", searchPlaceholder: "Rechercher un produit...",
    sortBy: "Trier par", priceLowHigh: "Prix croissant", priceHighLow: "Prix décroissant", nameAZ: "Nom A-Z",
    addProductBtn: "+ Ajouter un produit", cancel: "Annuler", create: "Créer",
    loadingProducts: "Chargement des produits...", noProductFound: "Aucun produit trouvé.",
    viewDetails: "Voir les détails", addToCartBtn: "Ajouter au panier",
    yourCart: "Votre Panier", checkoutBtn: "Commander", clearCartBtn: "Vider le panier", cartEmpty: "Votre panier est vide.",
    quantityLabel: "Quantité", totalLabel: "Total",
    edit: "Modifier", delete: "Supprimer", save: "Enregistrer",
    myFavorites: "Mes Favoris", favoritesEmptyText: "Aucun favori pour le moment.",
    administrator: "Administrateur", customer: "Client",
    editName: "Modifier le nom", darkMode: "Mode sombre", language: "Langue", sendComment: "Envoyer un commentaire", logout: "Déconnexion",
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");

  useEffect(() => {
    AsyncStorage.getItem("appLang").then((v) => { if (v) setLang(v); });
  }, []);

  const toggleLanguage = async () => {
    const next = lang === "en" ? "fr" : "en";
    setLang(next);
    await AsyncStorage.setItem("appLang", next);
  };

  const t = (key) => translations[lang][key] || key;

  return <LanguageContext.Provider value={{ lang, toggleLanguage, t }}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
