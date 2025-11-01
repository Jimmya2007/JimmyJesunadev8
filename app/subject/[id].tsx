import { router, useLocalSearchParams } from 'expo-router'
import React from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import BackButton from '../../components/BackButton'
import { useAppTheme } from '../_layout'

const SubjectDetailPage = () => {
  const { colors } = useAppTheme()
  const params = useLocalSearchParams()
  const subjectName = params.subject as string
  const className = params.class as string

  // Get subject data based on params
  const subjectData = getSubjectData(subjectName, className)

  if (!subjectData) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorIcon}>❌</Text>
          <Text style={[styles.errorText, { color: colors.text }]}>Matière non trouvée</Text>
          <TouchableOpacity 
            style={[styles.backButton, { backgroundColor: colors.primary }]}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>Retour</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Enhanced Header */}
        <View style={[styles.header, { backgroundColor: subjectData.color + '15' }]}>
          <View style={styles.headerTop}>
            <BackButton />
            <View style={styles.headerCenter}>
              <View style={[styles.iconContainer, { backgroundColor: subjectData.color }]}>
                <Text style={styles.headerIcon}>{subjectData.icon}</Text>
              </View>
              <Text style={[styles.headerTitle, { color: colors.text }]}>
                {subjectData.name}
              </Text>
              <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
                {className === 'ns4' ? 'Nouveau Secondaire 4' : '9ème Année Fondamentale'}
              </Text>
            </View>
            <View style={styles.placeholder} />
          </View>
          
          {/* Stats Overview */}
          <View style={styles.statsContainer}>
            <View style={[styles.statBadge, { backgroundColor: subjectData.color + '20' }]}>
              <Text style={[styles.statNumber, { color: subjectData.color }]}>
                {subjectData.chapters.length}
              </Text>
              <Text style={[styles.statLabel, { color: subjectData.color }]}>
                Chapitres
              </Text>
            </View>
            <View style={[styles.statBadge, { backgroundColor: subjectData.color + '20' }]}>
              <Text style={[styles.statNumber, { color: subjectData.color }]}>
                {subjectData.totalHours}
              </Text>
              <Text style={[styles.statLabel, { color: subjectData.color }]}>
                Heures
              </Text>
            </View>
            <View style={[styles.statBadge, { backgroundColor: subjectData.color + '20' }]}>
              <Text style={[styles.statNumber, { color: subjectData.color }]}>
                {subjectData.quizzes.length}
              </Text>
              <Text style={[styles.statLabel, { color: subjectData.color }]}>
                Quiz
              </Text>
            </View>
          </View>
        </View>

        {/* Programme Button */}
        <View style={styles.programmeButtonContainer}>
          <TouchableOpacity
            style={[styles.programmeButton, { backgroundColor: subjectData.color }]}
            onPress={() => router.push(`/programme?subject=${subjectName}&class=${className}` as any)}
            activeOpacity={0.8}
          >
            <Text style={styles.programmeButtonIcon}>📋</Text>
            <View style={styles.programmeButtonTextContainer}>
              <Text style={styles.programmeButtonTitle}>Voir le Programme Complet</Text>
              <Text style={styles.programmeButtonSubtitle}>
                Objectifs, sujets et compétences à acquérir
              </Text>
            </View>
            <Text style={styles.programmeButtonArrow}>→</Text>
          </TouchableOpacity>
        </View>

        {/* Chapters Section */}
        <View style={styles.sectionsContainer}>
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleContainer}>
                <Text style={[styles.sectionIcon, { color: subjectData.color }]}>📚</Text>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  Chapitres du Cours
                </Text>
              </View>
              <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
                {subjectData.chapters.length} chapitres • {subjectData.totalHours} heures
              </Text>
            </View>
            
            <View style={styles.chaptersList}>
              {subjectData.chapters.map((chapter: any, index: number) => (
                <TouchableOpacity
                  key={index}
                  style={[styles.chapterCard, { 
                    backgroundColor: colors.card,
                    borderLeftColor: subjectData.color,
                  }]}
                  activeOpacity={0.8}
                  onPress={() => {
                    // Navigate to chapter detail page with chapter ID
                    if (chapter.id) {
                      router.push(`/chapter/${chapter.id}` as any)
                    }
                  }}
                >
                  <View style={styles.chapterHeader}>
                    <View style={styles.chapterNumberContainer}>
                      <View style={[styles.chapterNumber, { backgroundColor: subjectData.color + '20' }]}>
                        <Text style={[styles.chapterNumberText, { color: subjectData.color }]}>
                          {index + 1}
                        </Text>
                      </View>
                      <View style={styles.chapterInfo}>
                        <Text style={[styles.chapterTitle, { color: colors.text }]}>
                          {chapter.title}
                        </Text>
                        <Text style={[styles.chapterDescription, { color: colors.textSecondary }]}>
                          {chapter.description}
                        </Text>
                      </View>
                    </View>
                    <View style={[styles.chapterArrow, { backgroundColor: subjectData.color + '15' }]}>
                      <Text style={[styles.arrowText, { color: subjectData.color }]}>→</Text>
                    </View>
                  </View>
                  
                  <View style={styles.chapterMeta}>
                    <View style={[styles.metaItem, { backgroundColor: colors.surface }]}>
                      <Text style={[styles.metaIcon, { color: subjectData.color }]}>📖</Text>
                      <Text style={[styles.metaText, { color: colors.textSecondary }]}>
                        {chapter.lessons} leçons
                      </Text>
                    </View>
                    <View style={[styles.metaItem, { backgroundColor: colors.surface }]}>
                      <Text style={[styles.metaIcon, { color: subjectData.color }]}>⏱️</Text>
                      <Text style={[styles.metaText, { color: colors.textSecondary }]}>
                        {chapter.duration}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Quiz Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleContainer}>
                <Text style={[styles.sectionIcon, { color: subjectData.color }]}>🎯</Text>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  Quiz & Évaluations
                </Text>
              </View>
              <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
                Testez vos connaissances
              </Text>
            </View>
            
            <View style={styles.quizzesGrid}>
              {subjectData.quizzes.map((quiz: any, index: number) => (
                <TouchableOpacity
                  key={index}
                  style={[styles.quizCard, { 
                    backgroundColor: colors.card,
                    borderColor: subjectData.color + '30',
                  }]}
                  activeOpacity={0.8}
                >
                  <View style={styles.quizHeader}>
                    <View style={[styles.quizIconContainer, { backgroundColor: subjectData.color + '15' }]}>
                      <Text style={[styles.quizIcon, { color: subjectData.color }]}>
                        {quiz.icon}
                      </Text>
                    </View>
                    <View style={styles.quizInfo}>
                      <Text style={[styles.quizTitle, { color: colors.text }]}>
                        {quiz.title}
                      </Text>
                      <Text style={[styles.quizDescription, { color: colors.textSecondary }]}>
                        {quiz.description}
                      </Text>
                    </View>
                  </View>
                  
                  <View style={styles.quizFooter}>
                    <View style={styles.quizMeta}>
                      <View style={[styles.quizBadge, { backgroundColor: colors.surface }]}>
                        <Text style={[styles.quizBadgeText, { color: colors.textSecondary }]}>
                          ❓ {quiz.questions}
                        </Text>
                      </View>
                      <View style={[styles.quizBadge, { backgroundColor: colors.surface }]}>
                        <Text style={[styles.quizBadgeText, { color: colors.textSecondary }]}>
                          ⏱️ {quiz.duration}
                        </Text>
                      </View>
                    </View>
                    
                    <View style={styles.quizRight}>
                      {quiz.difficulty && (
                        <View style={[
                          styles.difficultyBadge, 
                          { backgroundColor: getDifficultyColor(quiz.difficulty) + '20' }
                        ]}>
                          <Text style={[
                            styles.difficultyText, 
                            { color: getDifficultyColor(quiz.difficulty) }
                          ]}>
                            {quiz.difficulty}
                          </Text>
                        </View>
                      )}
                      <View style={[styles.quizArrow, { backgroundColor: subjectData.color + '20' }]}>
                        <Text style={[styles.arrowText, { color: subjectData.color }]}>▶</Text>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  )
}

// Helper function for difficulty colors
function getDifficultyColor(difficulty: string): string {
  switch (difficulty.toLowerCase()) {
    case 'facile':
      return '#10B981'
    case 'moyen':
      return '#F59E0B'
    case 'difficile':
      return '#EF4444'
    default:
      return '#6B7280'
  }
}

// Helper function to get subject data (keep your existing data)
function getSubjectData(subject: string, className: string) {
  // Your existing getSubjectData function remains the same
  const subjectsData: any = {
    'mathematiques': {
      name: 'Mathématiques',
      icon: '📐',
      color: '#3B82F6',
      totalHours: className === 'ns4' ? '120' : '80',
      chapters: className === 'ns4' ? [
        { id: 'math-ns4-fonctions', title: 'Fonctions et limites', description: 'Étude des fonctions continues et limites', lessons: 8, duration: '12h' },
        { id: 'math-ns4-derivees', title: 'Dérivées', description: 'Calcul différentiel et applications', lessons: 10, duration: '15h' },
        { id: 'math-ns4-integrales', title: 'Intégrales', description: 'Calcul intégral et primitives', lessons: 9, duration: '14h' },
        { id: 'math-ns4-suites', title: 'Suites numériques', description: 'Convergence et divergence', lessons: 7, duration: '10h' },
        { id: 'math-ns4-probabilites', title: 'Probabilités', description: 'Lois de probabilité et statistiques', lessons: 8, duration: '12h' },
        { id: 'math-ns4-geometrie', title: 'Géométrie analytique', description: 'Vecteurs et géométrie dans l\'espace', lessons: 9, duration: '13h' },
      ] : [
        { title: 'Algèbre', description: 'Équations et inéquations', lessons: 6, duration: '10h' },
        { title: 'Géométrie', description: 'Figures planes et solides', lessons: 7, duration: '12h' },
        { title: 'Arithmétique', description: 'Nombres et opérations', lessons: 5, duration: '8h' },
        { title: 'Fonctions linéaires', description: 'Fonctions affines et proportionnalité', lessons: 6, duration: '10h' },
      ],
      quizzes: className === 'ns4' ? [
        { title: 'Quiz: Fonctions', description: 'Testez vos connaissances sur les fonctions', icon: '📝', questions: 15, duration: '20 min', difficulty: 'Moyen' },
        { title: 'Quiz: Dérivées', description: 'Évaluation sur le calcul différentiel', icon: '✏️', questions: 20, duration: '30 min', difficulty: 'Difficile' },
        { title: 'Quiz: Intégrales', description: 'Exercices sur les primitives', icon: '📊', questions: 18, duration: '25 min', difficulty: 'Difficile' },
        { title: 'Examen Blanc', description: 'Simulation d\'examen complet', icon: '🎯', questions: 40, duration: '2h', difficulty: 'Difficile' },
      ] : [
        { title: 'Quiz: Algèbre', description: 'Questions sur les équations', icon: '📝', questions: 10, duration: '15 min', difficulty: 'Facile' },
        { title: 'Quiz: Géométrie', description: 'Figures et calculs', icon: '📐', questions: 12, duration: '18 min', difficulty: 'Moyen' },
        { title: 'Quiz: Arithmétique', description: 'Opérations et nombres', icon: '🔢', questions: 10, duration: '15 min', difficulty: 'Facile' },
        { title: 'Examen Final', description: 'Évaluation complète', icon: '🎯', questions: 30, duration: '1h30', difficulty: 'Moyen' },
      ]
    },
    // ... keep all your existing subject data objects exactly as they are
    'physique': {
      name: 'Physique',
      icon: '⚛️',
      color: '#8B5CF6',
      totalHours: className === 'ns4' ? '100' : '60',
      chapters: className === 'ns4' ? [
        { id: 'physique-ns4-mecanique', title: 'Mécanique', description: 'Cinématique et dynamique', lessons: 10, duration: '15h' },
        { id: 'physique-ns4-optique', title: 'Optique', description: 'Lumière et lentilles', lessons: 8, duration: '12h' },
        { id: 'physique-ns4-electricite', title: 'Électricité', description: 'Circuits et courants', lessons: 9, duration: '14h' },
        { id: 'physique-ns4-ondes', title: 'Ondes', description: 'Ondes mécaniques et sonores', lessons: 7, duration: '11h' },
      ] : [
        { title: 'Mécanique de base', description: 'Forces et mouvements', lessons: 6, duration: '10h' },
        { title: 'Électricité simple', description: 'Circuits électriques de base', lessons: 5, duration: '8h' },
        { title: 'Énergie', description: 'Formes et transformations d\'énergie', lessons: 5, duration: '8h' },
      ],
      quizzes: [
        { title: 'Quiz: Mécanique', description: 'Forces et mouvements', icon: '⚡', questions: 12, duration: '18 min', difficulty: 'Moyen' },
        { title: 'Quiz: Électricité', description: 'Circuits et courants', icon: '🔌', questions: 10, duration: '15 min', difficulty: 'Facile' },
        { title: 'Examen Pratique', description: 'Expériences et calculs', icon: '🎯', questions: 25, duration: '1h', difficulty: 'Moyen' },
      ]
    },
    // ... include all other subjects from your original code
  }

  return subjectsData[subject] || null
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 32,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  headerCenter: {
    alignItems: 'center',
    flex: 1,
  },
  placeholder: {
    width: 40,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
    marginBottom: 16,
  },
  headerIcon: {
    fontSize: 40,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 4,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: 16,
    fontWeight: '600',
    opacity: 0.8,
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  statBadge: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 16,
    minWidth: 80,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '700',
    opacity: 0.9,
  },
  sectionsContainer: {
    padding: 24,
    gap: 32,
  },
  section: {
    gap: 16,
  },
  sectionHeader: {
    gap: 8,
  },
  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  sectionIcon: {
    fontSize: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  sectionSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    opacity: 0.7,
    marginLeft: 32,
  },
  chaptersList: {
    gap: 12,
  },
  chapterCard: {
    borderRadius: 20,
    padding: 20,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    gap: 16,
  },
  chapterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  chapterNumberContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    flex: 1,
  },
  chapterNumber: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  chapterNumberText: {
    fontSize: 20,
    fontWeight: '800',
  },
  chapterInfo: {
    flex: 1,
    gap: 6,
  },
  chapterTitle: {
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 24,
  },
  chapterDescription: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.8,
  },
  chapterArrow: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  arrowText: {
    fontSize: 18,
    fontWeight: '700',
  },
  chapterMeta: {
    flexDirection: 'row',
    gap: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  metaIcon: {
    fontSize: 12,
  },
  metaText: {
    fontSize: 12,
    fontWeight: '600',
  },
  quizzesGrid: {
    gap: 16,
  },
  quizCard: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    gap: 16,
  },
  quizHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
  },
  quizIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  quizIcon: {
    fontSize: 24,
  },
  quizInfo: {
    flex: 1,
    gap: 6,
  },
  quizTitle: {
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 22,
  },
  quizDescription: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.8,
  },
  quizFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quizMeta: {
    flexDirection: 'row',
    gap: 8,
  },
  quizBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  quizBadgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  quizRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  difficultyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: '700',
  },
  quizArrow: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  errorIcon: {
    fontSize: 64,
    marginBottom: 20,
  },
  errorText: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 24,
  },
  backButton: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  programmeButtonContainer: {
    paddingHorizontal: 24,
    marginTop: 8,
    marginBottom: 24,
  },
  programmeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
    gap: 16,
  },
  programmeButtonIcon: {
    fontSize: 28,
  },
  programmeButtonTextContainer: {
    flex: 1,
  },
  programmeButtonTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
    letterSpacing: 0.2,
  },
  programmeButtonSubtitle: {
    fontSize: 13,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.85)',
    lineHeight: 18,
  },
  programmeButtonArrow: {
    fontSize: 24,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  bottomSpacing: {
    height: 100,
  },
})

export default SubjectDetailPage