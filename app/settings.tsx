import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React from 'react';
import { Alert, Modal, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUser } from '../components/UserProvider';
import { useAppTheme } from './_layout';
import LanguageSelector from './components/LanguageSelector';
import { Language, useLanguage } from './contexts/LanguageContext';

const SettingsPage = () => {
  const { colors, isDarkMode, toggleTheme } = useAppTheme();
  const { logout, clearAllData } = useUser();
  const { language, t } = useLanguage();
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [showLanguageModal, setShowLanguageModal] = React.useState(false);
  const [showStorageModal, setShowStorageModal] = React.useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = React.useState(false);
  const [showAboutModal, setShowAboutModal] = React.useState(false);

  const getLanguageName = (lang: Language): string => {
    const names = {
      en: 'English',
      fr: 'Français',
      ht: 'Kreyòl Ayisyen',
      es: 'Español'
    };
    return names[lang];
  };

  const handleClearCache = () => {
    Alert.alert(
      t('confirmClearCache'),
      'Cette action va supprimer toutes les données locales, le cache et redémarrer l\'application. Continuer?',
      [
        {
          text: t('cancel'),
          style: 'cancel',
        },
        {
          text: t('clearCache'),
          style: 'destructive',
          onPress: async () => {
            try {
              // Clear all AsyncStorage data
              await AsyncStorage.clear();
              
              // Clear user data from context
              await clearAllData();
              
              // Show success message and navigate to home
              Alert.alert(
                t('success'),
                'Cache vidé avec succès. Veuillez redémarrer l\'application manuellement.',
                [
                  { 
                    text: t('ok'), 
                    onPress: () => {
                      // Navigate to root
                      router.replace('/');
                    }
                  }
                ]
              );
            } catch (error) {
              console.error('Clear cache error:', error);
              Alert.alert(t('error'), 'Impossible de vider le cache. Veuillez réessayer.');
            }
          },
        },
      ]
    );
  };

  const settingsOptions = [
    { id: 2, title: t('language'), icon: '🌐', description: `${t('selectLanguage')}: ${getLanguageName(language)}`, action: () => setShowLanguageModal(true) },
    { id: 4, title: t('clearCache'), icon: '💾', description: t('clearCacheDescription'), action: handleClearCache },
    { id: 5, title: 'Confidentialité', icon: '🔒', description: 'Paramètres de confidentialité', action: () => setShowPrivacyModal(true) },
    { id: 6, title: 'À propos', icon: 'ℹ️', description: 'Informations sur l\'application', action: () => setShowAboutModal(true) },
  ];

  const handleSignOut = () => {
    Alert.alert(
      'Déconnexion',
      'Êtes-vous sûr de vouloir vous déconnecter?',
      [
        {
          text: t('cancel'),
          style: 'cancel',
        },
        {
          text: 'Se déconnecter',
          style: 'destructive',
          onPress: async () => {
            try {
              await logout();
              // Redirect to home page after successful logout
              router.replace('/');
            } catch (error) {
              Alert.alert(t('error'), 'Impossible de se déconnecter. Veuillez réessayer.');
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.container}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Paramètres</Text>
        </View>

        {/* Settings List */}
        <ScrollView style={styles.settingsList} showsVerticalScrollIndicator={false}>
          {/* Notifications Toggle */}
          <View style={[styles.settingItem, { backgroundColor: colors.surface }]}>
            <View style={[styles.settingIcon, { backgroundColor: colors.background }]}>
              <Text style={styles.iconText}>🔔</Text>
            </View>
            <View style={styles.settingInfo}>
              <Text style={[styles.settingTitle, { color: colors.text }]}>Notifications</Text>
              <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                {notificationsEnabled ? 'Activées' : 'Désactivées'}
              </Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={notificationsEnabled ? '#FFFFFF' : '#F3F4F6'}
            />
          </View>

          {settingsOptions.map((option) => (
            <TouchableOpacity key={option.id} style={[styles.settingItem, { backgroundColor: colors.surface }]} onPress={option.action}>
              <View style={[styles.settingIcon, { backgroundColor: colors.background }]}>
                <Text style={styles.iconText}>{option.icon}</Text>
              </View>
              <View style={styles.settingInfo}>
                <Text style={[styles.settingTitle, { color: colors.text }]}>{option.title}</Text>
                <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>{option.description}</Text>
              </View>
              <Text style={[styles.arrow, { color: colors.textSecondary }]}>›</Text>
            </TouchableOpacity>
          ))}

          {/* Dark Mode Toggle */}
          <View style={[styles.settingItem, { backgroundColor: colors.surface }]}>
            <View style={[styles.settingIcon, { backgroundColor: colors.background }]}>
              <Text style={styles.iconText}>🌙</Text>
            </View>
            <View style={styles.settingInfo}>
              <Text style={[styles.settingTitle, { color: colors.text }]}>Mode sombre</Text>
              <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                {isDarkMode ? 'Mode sombre activé' : 'Mode clair activé'}
              </Text>
            </View>
            <Switch
              value={isDarkMode}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={isDarkMode ? '#FFFFFF' : '#F3F4F6'}
            />
          </View>

          {/* Sign Out Button */}
          <TouchableOpacity 
            style={[
              styles.signOutButton, 
              { 
                backgroundColor: isDarkMode ? '#1F2937' : '#FEF2F2',
                borderColor: isDarkMode ? '#374151' : '#FECACA'
              }
            ]} 
            onPress={handleSignOut}
          >
            <View style={[
              styles.signOutIcon, 
              { backgroundColor: isDarkMode ? '#374151' : '#FEE2E2' }
            ]}>
              <Text style={styles.signOutIconText}>🚪</Text>
            </View>
            <View style={styles.signOutInfo}>
              <Text style={[
                styles.signOutTitle, 
                { color: isDarkMode ? '#EF4444' : '#DC2626' }
              ]}>
                Se déconnecter
              </Text>
              <Text style={[
                styles.signOutDescription, 
                { color: isDarkMode ? '#9CA3AF' : '#991B1B' }
              ]}>
                Fermer votre session
              </Text>
            </View>
          </TouchableOpacity>
        </ScrollView>

        {/* Language Modal */}
        <Modal visible={showLanguageModal} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <LanguageSelector onClose={() => setShowLanguageModal(false)} />
          </View>
        </Modal>

        {/* Storage Modal */}
        <Modal visible={showStorageModal} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Stockage</Text>
              <View style={styles.storageInfo}>
                <Text style={[styles.storageText, { color: colors.text }]}>Données locales: ~2.5 MB</Text>
                <Text style={[styles.storageText, { color: colors.text }]}>Cache: ~1.2 MB</Text>
                <Text style={[styles.storageText, { color: colors.text }]}>Total: ~3.7 MB</Text>
              </View>
              <TouchableOpacity 
                style={[
                  styles.clearCacheButton, 
                  { 
                    backgroundColor: isDarkMode ? '#1F2937' : '#FEF2F2',
                    borderColor: isDarkMode ? '#374151' : '#FECACA'
                  }
                ]} 
                onPress={() => {
                  setShowStorageModal(false);
                  handleClearCache();
                }}
              >
                <Text style={[
                  styles.clearCacheText, 
                  { color: isDarkMode ? '#EF4444' : '#DC2626' }
                ]}>
                  Vider le cache
                </Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.closeButton, { backgroundColor: colors.primary }]} 
                onPress={() => setShowStorageModal(false)}
              >
                <Text style={styles.closeButtonText}>Fermer</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* Privacy Modal */}
        <Modal visible={showPrivacyModal} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Confidentialité</Text>
              <ScrollView style={styles.privacyContent}>
                <Text style={[styles.privacyText, { color: colors.text }]}>• Toutes vos données sont stockées localement sur votre appareil</Text>
                <Text style={[styles.privacyText, { color: colors.text }]}>• Aucune donnée n'est partagée avec des tiers</Text>
                <Text style={[styles.privacyText, { color: colors.text }]}>• L'application fonctionne 100% hors ligne</Text>
                <Text style={[styles.privacyText, { color: colors.text }]}>• Vos progrès et préférences restent privés</Text>
              </ScrollView>
              <TouchableOpacity 
                style={[styles.closeButton, { backgroundColor: colors.primary }]} 
                onPress={() => setShowPrivacyModal(false)}
              >
                <Text style={styles.closeButtonText}>Fermer</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* About Modal */}
        <Modal visible={showAboutModal} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>À propos</Text>
              <View style={styles.aboutContent}>
                <Text style={[styles.aboutText, { color: colors.text }]}>9&Bacc - Application de révision</Text>
                <Text style={[styles.aboutVersion, { color: colors.textSecondary }]}>Version 1.0.0</Text>
                <Text style={[styles.aboutDescription, { color: colors.text }]}>
                  Une application complète pour réviser vos cours de 9ème Année Fondamentale et Nouveau Secondaire 4.
                </Text>
                <Text style={[styles.aboutCopyright, { color: colors.textSecondary }]}>© 2025 9&Bacc. Tous droits réservés.</Text>
              </View>
              <TouchableOpacity 
                style={[styles.closeButton, { backgroundColor: colors.primary }]} 
                onPress={() => setShowAboutModal(false)}
              >
                <Text style={styles.closeButtonText}>Fermer</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 18,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  placeholder: {
    width: 40,
  },
  settingsList: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  iconText: {
    fontSize: 18,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 12,
  },
  arrow: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  signOutIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  signOutIconText: {
    fontSize: 18,
  },
  signOutInfo: {
    flex: 1,
  },
  signOutTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  signOutDescription: {
    fontSize: 12,
  },
  themeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    borderRadius: 16,
    padding: 20,
    maxHeight: '70%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  languageOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#F3F4F6',
  },
  selectedOption: {
    backgroundColor: '#E0E7FF',
  },
  languageText: {
    fontSize: 16,
    fontWeight: '500',
  },
  checkmark: {
    fontSize: 18,
    color: '#3B82F6',
  },
  closeButton: {
    marginTop: 16,
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  storageInfo: {
    marginBottom: 20,
  },
  storageText: {
    fontSize: 16,
    marginBottom: 12,
    paddingVertical: 8,
  },
  clearCacheButton: {
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
  },
  clearCacheText: {
    fontSize: 16,
    fontWeight: '600',
  },
  privacyContent: {
    maxHeight: 300,
    marginBottom: 20,
  },
  privacyText: {
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 12,
  },
  aboutContent: {
    alignItems: 'center',
    marginBottom: 20,
  },
  aboutText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  aboutVersion: {
    fontSize: 14,
    marginBottom: 16,
  },
  aboutDescription: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 16,
  },
  aboutCopyright: {
    fontSize: 12,
    marginTop: 8,
  },
});

export default SettingsPage;