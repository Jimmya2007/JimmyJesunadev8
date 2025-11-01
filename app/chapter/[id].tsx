import { router, useLocalSearchParams } from 'expo-router'
import React, { useState } from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, Dimensions } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useAppTheme } from '../_layout'
import BackButton from '../../components/BackButton'

const { width } = Dimensions.get('window')

interface Lesson {
  id: string
  title: string
  duration: string
  videoUrl?: string
  content: string
  exercises?: number
}

interface ChapterData {
  id: string
  title: string
  subject: string
  subjectIcon: string
  subjectColor: string
  description: string
  lessons: Lesson[]
  totalDuration: string
}

const ChapterDetailPage = () => {
  const { colors, isDarkMode } = useAppTheme()
  const params = useLocalSearchParams()
  const chapterId = params.id as string
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null)
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set())

  // Get chapter data
  const chapterData = getChapterData(chapterId)

  if (!chapterData) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorIcon}>❌</Text>
          <Text style={[styles.errorText, { color: colors.text }]}>Chapitre non trouvé</Text>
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

  const toggleLessonComplete = (lessonId: string) => {
    const newCompleted = new Set(completedLessons)
    if (newCompleted.has(lessonId)) {
      newCompleted.delete(lessonId)
    } else {
      newCompleted.add(lessonId)
    }
    setCompletedLessons(newCompleted)
  }

  const progress = (completedLessons.size / chapterData.lessons.length) * 100

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: chapterData.subjectColor + '15' }]}>
          <View style={styles.headerTop}>
            <BackButton />
            <View style={styles.headerCenter}>
              <View style={[styles.subjectBadge, { backgroundColor: chapterData.subjectColor + '20' }]}>
                <Text style={styles.subjectIcon}>{chapterData.subjectIcon}</Text>
                <Text style={[styles.subjectName, { color: chapterData.subjectColor }]}>
                  {chapterData.subject}
                </Text>
              </View>
              <Text style={[styles.chapterTitle, { color: colors.text }]}>
                {chapterData.title}
              </Text>
              <Text style={[styles.chapterDescription, { color: colors.textSecondary }]}>
                {chapterData.description}
              </Text>
            </View>
            <View style={styles.placeholder} />
          </View>

          {/* Progress */}
          <View style={styles.progressSection}>
            <View style={styles.progressHeader}>
              <Text style={[styles.progressLabel, { color: colors.text }]}>
                Progression
              </Text>
              <Text style={[styles.progressPercentage, { color: chapterData.subjectColor }]}>
                {Math.round(progress)}%
              </Text>
            </View>
            <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
              <View 
                style={[
                  styles.progressFill, 
                  { 
                    width: `${progress}%`,
                    backgroundColor: chapterData.subjectColor
                  }
                ]} 
              />
            </View>
            <View style={styles.progressStats}>
              <Text style={[styles.progressStat, { color: colors.textSecondary }]}>
                {completedLessons.size}/{chapterData.lessons.length} leçons
              </Text>
              <Text style={[styles.progressStat, { color: colors.textSecondary }]}>
                ⏱️ {chapterData.totalDuration}
              </Text>
            </View>
          </View>
        </View>

        {/* Lessons List */}
        <View style={styles.lessonsSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Leçons du Chapitre
          </Text>

          {chapterData.lessons.map((lesson, index) => {
            const isCompleted = completedLessons.has(lesson.id)
            const isSelected = selectedLesson?.id === lesson.id

            return (
              <View key={lesson.id} style={styles.lessonContainer}>
                <TouchableOpacity
                  style={[
                    styles.lessonCard,
                    { backgroundColor: colors.surface },
                    isSelected && { 
                      borderColor: chapterData.subjectColor,
                      borderWidth: 2,
                    }
                  ]}
                  onPress={() => setSelectedLesson(isSelected ? null : lesson)}
                  activeOpacity={0.8}
                >
                  <View style={styles.lessonHeader}>
                    <View style={styles.lessonLeft}>
                      <View style={[
                        styles.lessonNumber,
                        { backgroundColor: chapterData.subjectColor + '20' },
                        isCompleted && { backgroundColor: chapterData.subjectColor }
                      ]}>
                        {isCompleted ? (
                          <Text style={styles.checkIcon}>✓</Text>
                        ) : (
                          <Text style={[styles.lessonNumberText, { color: chapterData.subjectColor }]}>
                            {index + 1}
                          </Text>
                        )}
                      </View>
                      <View style={styles.lessonInfo}>
                        <Text style={[styles.lessonTitle, { color: colors.text }]}>
                          {lesson.title}
                        </Text>
                        <View style={styles.lessonMeta}>
                          {lesson.videoUrl && (
                            <View style={[styles.metaBadge, { backgroundColor: colors.background }]}>
                              <Text style={styles.metaIcon}>🎥</Text>
                              <Text style={[styles.metaText, { color: colors.textSecondary }]}>
                                Vidéo
                              </Text>
                            </View>
                          )}
                          <View style={[styles.metaBadge, { backgroundColor: colors.background }]}>
                            <Text style={styles.metaIcon}>⏱️</Text>
                            <Text style={[styles.metaText, { color: colors.textSecondary }]}>
                              {lesson.duration}
                            </Text>
                          </View>
                          {lesson.exercises && (
                            <View style={[styles.metaBadge, { backgroundColor: colors.background }]}>
                              <Text style={styles.metaIcon}>📝</Text>
                              <Text style={[styles.metaText, { color: colors.textSecondary }]}>
                                {lesson.exercises} ex
                              </Text>
                            </View>
                          )}
                        </View>
                      </View>
                    </View>
                    <TouchableOpacity
                      style={[
                        styles.completeButton,
                        { backgroundColor: colors.background },
                        isCompleted && { backgroundColor: chapterData.subjectColor + '20' }
                      ]}
                      onPress={() => toggleLessonComplete(lesson.id)}
                    >
                      <Text style={[
                        styles.completeIcon,
                        { color: isCompleted ? chapterData.subjectColor : colors.textSecondary }
                      ]}>
                        {isCompleted ? '✓' : '○'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>

                {/* Expanded Lesson Content */}
                {isSelected && (
                  <View style={[styles.lessonContent, { backgroundColor: colors.card }]}>
                    {/* Video Section */}
                    {lesson.videoUrl && (
                      <View style={styles.videoSection}>
                        <View style={[styles.videoPlaceholder, { backgroundColor: colors.background }]}>
                          <View style={[styles.playButton, { backgroundColor: chapterData.subjectColor }]}>
                            <Text style={styles.playIcon}>▶</Text>
                          </View>
                          <Text style={[styles.videoUrl, { color: colors.textSecondary }]}>
                            {lesson.videoUrl}
                          </Text>
                        </View>
                        <Text style={[styles.videoHint, { color: colors.textSecondary }]}>
                          💡 Cliquez pour regarder la vidéo
                        </Text>
                      </View>
                    )}

                    {/* Content */}
                    <View style={styles.contentSection}>
                      <Text style={[styles.contentTitle, { color: colors.text }]}>
                        📖 Contenu de la leçon
                      </Text>
                      <Text style={[styles.contentText, { color: colors.text }]}>
                        {lesson.content}
                      </Text>
                    </View>

                    {/* Action Buttons */}
                    <View style={styles.actionButtons}>
                      <TouchableOpacity 
                        style={[styles.actionButton, { backgroundColor: chapterData.subjectColor }]}
                      >
                        <Text style={styles.actionButtonText}>📝 Faire les exercices</Text>
                      </TouchableOpacity>
                      {lesson.videoUrl && (
                        <TouchableOpacity 
                          style={[styles.actionButtonSecondary, { borderColor: chapterData.subjectColor }]}
                        >
                          <Text style={[styles.actionButtonSecondaryText, { color: chapterData.subjectColor }]}>
                            🎥 Voir la vidéo
                          </Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                )}
              </View>
            )
          })}
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  )
}

// Sample data function
function getChapterData(chapterId: string): ChapterData | null {
  const chaptersDatabase: Record<string, ChapterData> = {
    'math-ns4-fonctions': {
      id: 'math-ns4-fonctions',
      title: 'Fonctions et limites',
      subject: 'Mathématiques',
      subjectIcon: '📐',
      subjectColor: '#3B82F6',
      description: 'Étude des fonctions continues et limites',
      totalDuration: '12h',
      lessons: [
        {
          id: 'lesson-1',
          title: 'Introduction aux fonctions',
          duration: '45 min',
          videoUrl: 'https://youtube.com/watch?v=example1',
          content: 'Une fonction est une relation entre deux ensembles qui associe à chaque élément du premier ensemble (domaine) un unique élément du second ensemble (codomaine).\n\nDans ce cours, nous allons explorer:\n• La définition formelle d\'une fonction\n• Les différents types de fonctions\n• La représentation graphique\n• Le domaine et l\'image d\'une fonction',
          exercises: 12
        },
        {
          id: 'lesson-2',
          title: 'Limites de fonctions',
          duration: '1h 15min',
          videoUrl: 'https://youtube.com/watch?v=example2',
          content: 'La limite d\'une fonction en un point est la valeur vers laquelle tend la fonction lorsque la variable s\'approche de ce point.\n\nPoints clés:\n• Limite finie en un point\n• Limite infinie\n• Limites à gauche et à droite\n• Théorèmes sur les limites',
          exercises: 15
        },
        {
          id: 'lesson-3',
          title: 'Continuité des fonctions',
          duration: '50 min',
          content: 'Une fonction est continue en un point si sa limite en ce point existe et est égale à la valeur de la fonction en ce point.\n\nNous étudierons:\n• Définition de la continuité\n• Fonctions continues sur un intervalle\n• Théorème des valeurs intermédiaires\n• Applications pratiques',
          exercises: 10
        },
        {
          id: 'lesson-4',
          title: 'Opérations sur les limites',
          duration: '1h',
          videoUrl: 'https://youtube.com/watch?v=example3',
          content: 'Les opérations algébriques sur les limites permettent de calculer des limites complexes à partir de limites simples.\n\nContenu:\n• Somme et différence de limites\n• Produit et quotient\n• Composition de fonctions\n• Formes indéterminées',
          exercises: 18
        },
      ]
    },
    'physique-ns4-mecanique': {
      id: 'physique-ns4-mecanique',
      title: 'Mécanique',
      subject: 'Physique',
      subjectIcon: '⚛️',
      subjectColor: '#8B5CF6',
      description: 'Cinématique et dynamique',
      totalDuration: '15h',
      lessons: [
        {
          id: 'lesson-1',
          title: 'Mouvement rectiligne uniforme',
          duration: '1h',
          videoUrl: 'https://youtube.com/watch?v=physics1',
          content: 'Le mouvement rectiligne uniforme (MRU) est un mouvement en ligne droite à vitesse constante.\n\nÉléments essentiels:\n• Équation horaire: x = x₀ + vt\n• Vitesse constante\n• Accélération nulle\n• Graphiques position-temps',
          exercises: 8
        },
        {
          id: 'lesson-2',
          title: 'Mouvement rectiligne uniformément varié',
          duration: '1h 30min',
          videoUrl: 'https://youtube.com/watch?v=physics2',
          content: 'Le MRUV est caractérisé par une accélération constante.\n\nFormules importantes:\n• v = v₀ + at\n• x = x₀ + v₀t + ½at²\n• v² = v₀² + 2a(x - x₀)\n• Applications: chute libre, freinage',
          exercises: 12
        },
      ]
    }
  }

  return chaptersDatabase[chapterId] || null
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
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
    gap: 12,
  },
  placeholder: {
    width: 40,
  },
  subjectBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  subjectIcon: {
    fontSize: 18,
  },
  subjectName: {
    fontSize: 14,
    fontWeight: '700',
  },
  chapterTitle: {
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  chapterDescription: {
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
    opacity: 0.8,
  },
  progressSection: {
    gap: 12,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressLabel: {
    fontSize: 16,
    fontWeight: '700',
  },
  progressPercentage: {
    fontSize: 20,
    fontWeight: '800',
  },
  progressBar: {
    height: 10,
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 5,
  },
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressStat: {
    fontSize: 13,
    fontWeight: '600',
  },
  lessonsSection: {
    padding: 24,
    gap: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 8,
  },
  lessonContainer: {
    marginBottom: 12,
  },
  lessonCard: {
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },
  lessonHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lessonLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  lessonNumber: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lessonNumberText: {
    fontSize: 18,
    fontWeight: '800',
  },
  checkIcon: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '800',
  },
  lessonInfo: {
    flex: 1,
    gap: 8,
  },
  lessonTitle: {
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 22,
  },
  lessonMeta: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  metaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  metaIcon: {
    fontSize: 12,
  },
  metaText: {
    fontSize: 11,
    fontWeight: '600',
  },
  completeButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  completeIcon: {
    fontSize: 18,
    fontWeight: '800',
  },
  lessonContent: {
    marginTop: 12,
    borderRadius: 16,
    padding: 20,
    gap: 20,
  },
  videoSection: {
    gap: 12,
  },
  videoPlaceholder: {
    height: 200,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  playIcon: {
    fontSize: 24,
    color: '#FFFFFF',
    marginLeft: 4,
  },
  videoUrl: {
    fontSize: 12,
    fontWeight: '600',
  },
  videoHint: {
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  contentSection: {
    gap: 12,
  },
  contentTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  contentText: {
    fontSize: 15,
    lineHeight: 24,
    opacity: 0.9,
  },
  actionButtons: {
    gap: 12,
  },
  actionButton: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  actionButtonSecondary: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
  },
  actionButtonSecondaryText: {
    fontSize: 16,
    fontWeight: '700',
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
  bottomSpacing: {
    height: 100,
  },
})

export default ChapterDetailPage
