import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Image } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react'
import { Link } from 'expo-router'

const CoursePage = () => {

  return (
    <SafeAreaView style={styles.safeArea}>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Link href="/subjects" asChild>
            <TouchableOpacity style={styles.backButton}>
              <Text style={styles.backIcon}>←</Text>
            </TouchableOpacity>
          </Link>
          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>Mathématiques</Text>
          </View>
          <TouchableOpacity style={styles.bookmarkButton}>
            <Text style={styles.bookmarkIcon}>🔖</Text>
          </TouchableOpacity>
        </View>

        {/* Chapter Title */}
        <View style={styles.chapterSection}>
          <Text style={styles.chapterTitle}>Chapitre 2: Les équations du premier degré</Text>
          
          <Text style={styles.chapterDescription}>
            Dans ce chapitre, nous allons explorer les équations du premier degré, un concept fondamental en mathématiques. Nous aborderons les méthodes de résolution, les applications pratiques, et les erreurs à éviter.
          </Text>
        </View>

        {/* Resume Section */}
        <View style={styles.resumeSection}>
          <Text style={styles.sectionTitle}>Résumé</Text>
          
          <Text style={styles.resumeText}>
            Une équation du premier degré est une égalité entre deux expressions mathématiques contenant une inconnue (généralement notée x) où la plus grande puissance de l'inconnue est 1. La forme générale est ax + b = 0, avec a et b des nombres réels et a ≠ 0.
          </Text>
          
          <Text style={styles.resumeText}>
            Pour résoudre une équation du premier degré, l'objectif est d'isoler l'inconnue x. On utilise les opérations inverses (addition/soustraction, multiplication/division) pour éliminer les termes constants et le coefficient de x.
          </Text>
          
          <View style={styles.exampleBox}>
            <Text style={styles.exampleTitle}>Exemple:</Text>
            <Text style={styles.exampleEquation}>Résoudre: 2x - 3 = 7.</Text>
            
            <View style={styles.stepsContainer}>
              <Text style={styles.stepText}>1. Soustraire 3 des deux côtés: 2x = 4.</Text>
              <Text style={styles.stepText}>2. Diviser par 2: x = 2.</Text>
            </View>
            
            <Text style={styles.solutionText}>
              La solution est <Text style={styles.highlightedText}>x = 2</Text>.
            </Text>
          </View>
        </View>

        {/* Video Section */}
        <View style={styles.videoSection}>
          <View style={styles.videoHeader}>
            <Text style={styles.videoIcon}>🎬</Text>
            <Text style={styles.videoTitle}>Vidéo explicative</Text>
          </View>
          
          <View style={styles.videoContainer}>
            <View style={styles.videoThumbnail}>
              <TouchableOpacity style={styles.playButton}>
                <Text style={styles.playIcon}>▶</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Resources Section */}
        <View style={styles.resolutionSection}>
          <TouchableOpacity style={styles.youtubeButton}>
            <Text style={styles.youtubeIcon}>▶</Text>
            <Text style={styles.youtubeText}>Regarder sur YouTube</Text>
          </TouchableOpacity>
        </View>

        {/* Quiz Section */}
        <View style={styles.quizSection}>
          <Text style={styles.quizTitle}>Testez vos connaissances !</Text>
          <Text style={styles.quizDescription}>
            Répondez à un quiz rapide sur ce chapitre.
          </Text>
          
          <Link href="/quiz" asChild>
            <TouchableOpacity style={styles.quizButton}>
              <Text style={styles.quizButtonText}>Commencer le Quiz</Text>
            </TouchableOpacity>
          </Link>
        </View>

        {/* Offline Notice */}
        <View style={styles.offlineNotice}>
          <Text style={styles.offlineIcon}>✅</Text>
          <Text style={styles.offlineText}>Contenu disponible hors-ligne</Text>
        </View>

        {/* Bottom spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  )
}

export default CoursePage

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F9FA',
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
    paddingTop: 40,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 20,
    color: '#333333',
    fontWeight: 'bold',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },
  bookmarkButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookmarkIcon: {
    fontSize: 20,
  },
  chapterSection: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginBottom: 10,
  },
  chapterTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 15,
  },
  chapterDescription: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
  },
  resumeSection: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 15,
  },
  resumeText: {
    fontSize: 14,
    color: '#333333',
    lineHeight: 20,
    marginBottom: 15,
  },
  exampleBox: {
    backgroundColor: '#F8F9FA',
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
  },
  exampleTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#3B82F6',
    marginBottom: 8,
  },
  exampleEquation: {
    fontSize: 14,
    color: '#333333',
    marginBottom: 10,
  },
  stepsContainer: {
    marginBottom: 10,
  },
  stepText: {
    fontSize: 14,
    color: '#333333',
    marginBottom: 5,
  },
  solutionText: {
    fontSize: 14,
    color: '#333333',
  },
  highlightedText: {
    color: '#3B82F6',
    fontWeight: 'bold',
  },
  videoSection: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginBottom: 10,
  },
  videoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  videoIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  videoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
  },
  videoContainer: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  videoThumbnail: {
    height: 200,
    backgroundColor: '#4A90E2',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  playButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: {
    fontSize: 24,
    color: '#333333',
    marginLeft: 3,
  },
  resolutionSection: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginBottom: 10,
  },
  resolutionDescription: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 15,
  },
  youtubeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF0000',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  youtubeIcon: {
    fontSize: 16,
    color: '#FFFFFF',
    marginRight: 8,
  },
  youtubeText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  quizSection: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginBottom: 10,
  },
  quizTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },
  quizDescription: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 15,
  },
  quizButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  quizButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  offlineNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    marginBottom: 10,
  },
  offlineIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  offlineText: {
    fontSize: 12,
    color: '#059669',
    fontWeight: '500',
  },
  bottomSpacing: {
    height: 50,
  },
})
