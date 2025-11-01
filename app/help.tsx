import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { useAppTheme } from './_layout';

const HelpPage = () => {
  const { colors } = useAppTheme();
  const helpSections = [
    {
      id: 1,
      title: 'Comment commencer?',
      content: 'Choisissez votre niveau d\'études depuis la page d\'accueil, puis sélectionnez une matière pour commencer à réviser.',
    },
    {
      id: 2,
      title: 'Comment utiliser les quiz?',
      content: 'Les quiz sont disponibles après avoir étudié un chapitre. Ils vous aident à tester vos connaissances.',
    },
    {
      id: 3,
      title: 'Mode hors-ligne',
      content: 'Vous pouvez télécharger les contenus pour les consulter même sans connexion internet.',
    },
    {
      id: 4,
      title: 'Suivi des progrès',
      content: 'Votre progression est automatiquement sauvegardée. Consultez votre profil pour voir vos statistiques.',
    },
    {
      id: 5,
      title: 'Support technique',
      content: 'En cas de problème, contactez-nous à support@9etbacc.com ou via les réseaux sociaux.',
    },
  ];

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.container}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
          <Link href="/" asChild>
            <TouchableOpacity style={[styles.backButton, { backgroundColor: colors.card }]}>
              <Text style={[styles.backIcon, { color: colors.text }]}>←</Text>
            </TouchableOpacity>
          </Link>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Aide</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Help Content */}
        <ScrollView style={styles.helpContent} showsVerticalScrollIndicator={false}>
          <View style={[styles.welcomeSection, { backgroundColor: colors.surface }]}>
            <Text style={styles.welcomeIcon}>❓</Text>
            <Text style={[styles.welcomeTitle, { color: colors.text }]}>Centre d'aide</Text>
            <Text style={[styles.welcomeSubtitle, { color: colors.textSecondary }]}>
              Trouvez des réponses à vos questions les plus fréquentes
            </Text>
          </View>

          {helpSections.map((section) => (
            <View key={section.id} style={[styles.helpSection, { backgroundColor: colors.surface }]}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>{section.title}</Text>
              <Text style={[styles.sectionContent, { color: colors.textSecondary }]}>{section.content}</Text>
            </View>
          ))}

          <View style={[styles.contactSection, { backgroundColor: colors.surface }]}>
            <Text style={[styles.contactTitle, { color: colors.text }]}>Besoin d'aide supplémentaire?</Text>
            <TouchableOpacity style={[styles.contactButton, { backgroundColor: colors.primary }]}>
              <Text style={styles.contactButtonText}>Nous contacter</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  helpContent: {
    flex: 1,
    paddingHorizontal: 20,
  },
  welcomeSection: {
    alignItems: 'center',
    borderRadius: 16,
    padding: 30,
    marginVertical: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  welcomeIcon: {
    fontSize: 40,
    marginBottom: 15,
  },
  welcomeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  helpSection: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  sectionContent: {
    fontSize: 14,
    lineHeight: 20,
  },
  contactSection: {
    alignItems: 'center',
    borderRadius: 16,
    padding: 25,
    marginVertical: 20,
    marginBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 15,
    textAlign: 'center',
  },
  contactButton: {
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  contactButtonText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});

export default HelpPage;
