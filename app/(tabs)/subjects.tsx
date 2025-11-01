import { Href, Link, router } from 'expo-router'
import React, { useState } from 'react'
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useUser } from '../../components/UserProvider'
import { useAppTheme } from '../_layout'

const SubjectsPage = () => {
  const [searchText, setSearchText] = useState('')
  const { user } = useUser()
  const { colors } = useAppTheme()

  // Block access if no class selected
  if (!user?.selectedClass) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📚</Text>
          <Text style={[styles.emptyTitle, { color: colors.text }]}>Aucune classe sélectionnée</Text>
          <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
            Veuillez choisir une classe sur la page d'accueil pour accéder aux matières.
          </Text>
          <TouchableOpacity 
            style={[styles.emptyButton, { backgroundColor: colors.primary }]} 
            onPress={() => router.push('/')}
          >
            <Text style={styles.emptyButtonText}>Aller à l'accueil</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    )
  }

  // Determine which subjects to show based on selected class
  const subjects = user.selectedClass === 'ns4' ? ns4Subjects : nineAFSubjects

  // Filter subjects based on search
  const filteredSubjects = searchText.trim() === '' 
    ? subjects 
    : subjects.filter(subject => 
        subject.name.toLowerCase().includes(searchText.toLowerCase()) ||
        subject.description.toLowerCase().includes(searchText.toLowerCase())
      )

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.card }]}>
          <View style={styles.headerContent}>
            <View style={styles.headerTop}>
              <View style={[styles.iconContainer, { backgroundColor: colors.primary }]}>
                <Text style={styles.headerIcon}>📚</Text>
              </View>
              <View style={styles.headerTextContainer}>
                <Text style={[styles.headerTitle, { color: colors.text }]}>
                  {user.selectedClass === 'ns4' ? 'Nouveau Secondaire 4' : '9ème Année Fondamentale'}
                </Text>
                <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
                  {filteredSubjects.length} matière{filteredSubjects.length > 1 ? 's' : ''} disponible{filteredSubjects.length > 1 ? 's' : ''}
                </Text>
              </View>
            </View>

            {/* Search Bar */}
            <View style={[styles.searchContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={styles.searchIcon}>🔍</Text>
              <TextInput
                style={[styles.searchInput, { color: colors.text }]}
                placeholder="Rechercher une matière..."
                value={searchText}
                onChangeText={setSearchText}
                placeholderTextColor={colors.textTertiary}
              />
              {searchText.length > 0 && (
                <TouchableOpacity onPress={() => setSearchText('')}>
                  <Text style={[styles.clearIcon, { color: colors.textTertiary }]}>✕</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>

        {/* Subjects Grid */}
        <View style={styles.subjectsContainer}>
          {filteredSubjects.length > 0 ? (
            <View style={styles.subjectsGrid}>
              {filteredSubjects.map((subject) => (
                <Link key={subject.id} href={subject.route as Href} asChild>
                  <TouchableOpacity 
                    style={[
                      styles.subjectCard, 
                      { 
                        backgroundColor: colors.card,
                        borderColor: colors.border,
                        shadowColor: subject.color,
                      }
                    ]}
                    activeOpacity={0.8}
                  >
                    {/* Card Header with Icon and Title */}
                    <View style={styles.cardHeader}>
                      <View style={[styles.subjectIconContainer, { backgroundColor: subject.color }]}>
                        <Text style={styles.subjectIcon}>{subject.icon}</Text>
                      </View>
                      <View style={styles.cardHeaderText}>
                        <Text style={[styles.subjectName, { color: colors.text }]} numberOfLines={1}>
                          {subject.name}
                        </Text>
                        <Text style={[styles.subjectDescription, { color: colors.textSecondary }]} numberOfLines={2}>
                          {subject.description}
                        </Text>
                      </View>
                    </View>

                    {/* Card Footer with Chapters */}
                    <View style={styles.cardFooter}>
                      <View style={[styles.chapterBadge, { backgroundColor: subject.color + '20' }]}>
                        <Text style={[styles.chapterText, { color: subject.color }]}>
                          {subject.chapters}
                        </Text>
                      </View>
                      <View style={[styles.arrowContainer, { backgroundColor: subject.color + '15' }]}>
                        <Text style={[styles.arrowIcon, { color: subject.color }]}>→</Text>
                      </View>
                    </View>

                    {/* Gradient Overlay Effect */}
                    <View style={[styles.gradientOverlay, { backgroundColor: subject.color + '08' }]} />
                  </TouchableOpacity>
                </Link>
              ))}
            </View>
          ) : (
            <View style={styles.noResults}>
              <Text style={styles.noResultsIcon}>🔍</Text>
              <Text style={[styles.noResultsText, { color: colors.text }]}>
                Aucune matière trouvée
              </Text>
              <Text style={[styles.noResultsSubtext, { color: colors.textSecondary }]}>
                Essayez un autre terme de recherche
              </Text>
            </View>
          )}
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  )
}

// 9AF Subjects Data
const nineAFSubjects = [
  {
    id: 1,
    name: 'Mathématiques',
    description: 'Algèbre, géométrie et arithmétique',
    chapters: '8 chapitres',
    icon: '📐',
    color: '#3B82F6',
    route: '/subject/mathematiques?subject=mathematiques&class=9af' as const
  },
  {
    id: 2,
    name: 'Physique',
    description: 'Mécanique et électricité',
    chapters: '6 chapitres',
    icon: '⚛️',
    color: '#8B5CF6',
    route: '/subject/physique?subject=physique&class=9af' as const
  },
  {
    id: 3,
    name: 'Kreyòl',
    description: 'Langue et littérature créole',
    chapters: '5 chapitres',
    icon: '🇭🇹',
    color: '#10B981',
    route: '/subject/kreyol?subject=kreyol&class=9af' as const
  },
  {
    id: 4,
    name: 'Sciences Naturelles',
    description: 'Biologie et environnement',
    chapters: '7 chapitres',
    icon: '🌿',
    color: '#059669',
    route: '/subject/sciences-naturelles?subject=sciences-naturelles&class=9af' as const
  },
  {
    id: 5,
    name: 'Français',
    description: 'Grammaire et littérature',
    chapters: '9 chapitres',
    icon: '📖',
    color: '#DC2626',
    route: '/subject/francais?subject=francais&class=9af' as const
  },
  {
    id: 6,
    name: 'Sciences Sociales',
    description: 'Histoire et géographie',
    chapters: '6 chapitres',
    icon: '🌍',
    color: '#D97706',
    route: '/subject/sciences-sociales?subject=sciences-sociales&class=9af' as const
  },
  {
    id: 7,
    name: 'Espagnol',
    description: 'Langue et culture hispanophone',
    chapters: '4 chapitres',
    icon: '🇪🇸',
    color: '#7C3AED',
    route: '/subject/espagnol?subject=espagnol&class=9af' as const
  },
  {
    id: 8,
    name: 'Anglais',
    description: 'Grammaire et conversation',
    chapters: '5 chapitres',
    icon: '🇺🇸',
    color: '#0891B2',
    route: '/subject/anglais?subject=anglais&class=9af' as const
  }
]

// NS4 Subjects Data
const ns4Subjects = [
  {
    id: 1,
    name: 'Mathématiques',
    description: 'Algèbre avancée et calcul',
    chapters: '12 chapitres',
    icon: '📐',
    color: '#3B82F6',
    route: '/subject/mathematiques?subject=mathematiques&class=ns4' as const
  },
  {
    id: 2,
    name: 'Philosophie',
    description: 'Pensée critique et éthique',
    chapters: '8 chapitres',
    icon: '💭',
    color: '#7C3AED',
    route: '/subject/philosophie?subject=philosophie&class=ns4' as const
  },
  {
    id: 3,
    name: 'Physique',
    description: 'Mécanique et optique',
    chapters: '10 chapitres',
    icon: '⚛️',
    color: '#8B5CF6',
    route: '/subject/physique?subject=physique&class=ns4' as const
  },
  {
    id: 4,
    name: 'Chimie',
    description: 'Chimie organique et inorganique',
    chapters: '8 chapitres',
    icon: '🧪',
    color: '#10B981',
    route: '/subject/chimie?subject=chimie&class=ns4' as const
  },
  {
    id: 5,
    name: 'Biologie',
    description: 'Biologie cellulaire et génétique',
    chapters: '9 chapitres',
    icon: '🧬',
    color: '#059669',
    route: '/subject/biologie?subject=biologie&class=ns4' as const
  },
  {
    id: 6,
    name: 'Littérature',
    description: 'Littérature française classique',
    chapters: '11 chapitres',
    icon: '📚',
    color: '#DC2626',
    route: '/subject/litterature?subject=litterature&class=ns4' as const
  },
  {
    id: 7,
    name: 'Histoire',
    description: 'Histoire contemporaine',
    chapters: '8 chapitres',
    icon: '🏛️',
    color: '#D97706',
    route: '/subject/histoire?subject=histoire&class=ns4' as const
  },
  {
    id: 8,
    name: 'Anglais',
    description: 'Littérature anglaise avancée',
    chapters: '7 chapitres',
    icon: '🇬🇧',
    color: '#0891B2',
    route: '/subject/anglais?subject=anglais&class=ns4' as const
  },
  {
    id: 9,
    name: 'Économie',
    description: 'Micro et macroéconomie',
    chapters: '5 chapitres',
    icon: '💼',
    color: '#F59E0B',
    route: '/subject/economie?subject=economie&class=ns4' as const
  }
]

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 24,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
  },
  headerContent: {
    gap: 20,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  headerIcon: {
    fontSize: 32,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  headerSubtitle: {
    fontSize: 15,
    fontWeight: '600',
    opacity: 0.75,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderWidth: 1.5,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 10,
    opacity: 0.5,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
  },
  clearIcon: {
    fontSize: 18,
    fontWeight: '600',
    paddingHorizontal: 8,
  },
  subjectsContainer: {
    padding: 20,
    paddingTop: 16,
  },
  subjectsGrid: {
    gap: 16,
  },
  subjectCard: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    marginBottom: 20,
  },
  subjectIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  subjectIcon: {
    fontSize: 28,
  },
  cardHeaderText: {
    flex: 1,
    gap: 6,
  },
  subjectName: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  subjectDescription: {
    fontSize: 14,
    fontWeight: '500',
    opacity: 0.7,
    lineHeight: 20,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chapterBadge: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  chapterText: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  arrowContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowIcon: {
    fontSize: 18,
    fontWeight: '700',
  },
  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '100%',
    zIndex: -1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  emptyButton: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },
  emptyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  noResults: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  noResultsIcon: {
    fontSize: 56,
    marginBottom: 16,
  },
  noResultsText: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  noResultsSubtext: {
    fontSize: 15,
  },
  bottomSpacing: {
    height: 100,
  },
})

export default SubjectsPage