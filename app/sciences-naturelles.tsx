import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import React from 'react'
import { Link } from 'expo-router'

const SciencesNaturellesPage = () => {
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
            <Text style={styles.headerTitle}>Sciences naturelles</Text>
          </View>
          <TouchableOpacity style={styles.bookmarkButton}>
            <Text style={styles.bookmarkIcon}>🔖</Text>
          </TouchableOpacity>
        </View>

        {/* Chapter Title */}
        <View style={styles.chapterSection}>
          <Text style={styles.chapterTitle}>Chapitre 5: L'écosystème et la biodiversité</Text>
          
          <Text style={styles.chapterDescription}>
            Dans ce chapitre, nous découvrirons les interactions entre les êtres vivants et leur environnement, ainsi que l'importance de la biodiversité pour l'équilibre écologique.
          </Text>
        </View>

        {/* Resume Section */}
        <View style={styles.resumeSection}>
          <Text style={styles.sectionTitle}>Résumé</Text>
          
          <Text style={styles.resumeText}>
            Un écosystème est un ensemble formé par une communauté d'êtres vivants et leur environnement physique. Il comprend des facteurs biotiques (vivants) et abiotiques (non-vivants).
          </Text>
          
          <Text style={styles.resumeText}>
            La biodiversité représente la variété des formes de vie sur Terre. Elle est essentielle pour maintenir l'équilibre des écosystèmes et assurer la survie des espèces.
          </Text>
          
          <View style={styles.exampleBox}>
            <Text style={styles.exampleTitle}>Exemple:</Text>
            <Text style={styles.exampleEquation}>Chaîne alimentaire simple:</Text>
            
            <View style={styles.stepsContainer}>
              <Text style={styles.stepText}>Producteurs → Consommateurs primaires → Consommateurs secondaires</Text>
              <Text style={styles.stepText}>Plantes → Herbivores → Carnivores</Text>
            </View>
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

        {/* Resolution Section */}
        <View style={styles.resolutionSection}>
          <Text style={styles.sectionTitle}>Observation de la nature</Text>
          <Text style={styles.resolutionDescription}>
            Des activités pratiques pour observer les écosystèmes.
          </Text>
          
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
          
          <TouchableOpacity style={styles.quizButton}>
            <Text style={styles.quizButtonText}>Commencer le Quiz</Text>
          </TouchableOpacity>
        </View>

        {/* Offline Notice */}
        <View style={styles.offlineNotice}>
          <Text style={styles.offlineIcon}>✅</Text>
          <Text style={styles.offlineText}>Contenu disponible hors-ligne</Text>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  )
}

export default SciencesNaturellesPage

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
    borderLeftColor: '#059669',
  },
  exampleTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#059669',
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
    backgroundColor: '#059669',
    justifyContent: 'center',
    alignItems: 'center',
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
    backgroundColor: '#059669',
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
