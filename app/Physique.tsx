import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Image } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import React from 'react'
import { Link } from 'expo-router'

const PhysiquePage = () => {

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
            <Text style={styles.headerTitle}>Physique</Text>
          </View>
          <TouchableOpacity style={styles.bookmarkButton}>
            <Text style={styles.bookmarkIcon}>🔖</Text>
          </TouchableOpacity>
        </View>

        {/* Chapter Title */}
        <View style={styles.chapterSection}>
          <Text style={styles.chapterTitle}>Chapitre 1: Les forces et le mouvement</Text>
          
          <Text style={styles.chapterDescription}>
            Dans ce chapitre, nous étudierons les forces et leur effet sur le mouvement des objets. Nous aborderons les lois de Newton, les différents types de forces, et leurs applications dans la vie quotidienne.
          </Text>
        </View>

        {/* Resume Section */}
        <View style={styles.resumeSection}>
          <Text style={styles.sectionTitle}>Résumé</Text>
          
          <Text style={styles.resumeText}>
            Une force est une action capable de modifier l'état de repos ou de mouvement d'un objet. Elle se mesure en Newtons (N) et possède une direction, un sens et une intensité.
          </Text>
          
          <Text style={styles.resumeText}>
            Les trois lois de Newton décrivent la relation entre les forces et le mouvement : l'inertie, la proportionnalité (F = ma), et l'action-réaction.
          </Text>
          
          <View style={styles.exampleBox}>
            <Text style={styles.exampleTitle}>Exemple:</Text>
            <Text style={styles.exampleEquation}>Calculer la force appliquée sur un objet:</Text>
            
            <View style={styles.stepsContainer}>
              <Text style={styles.stepText}>Masse (m) = 5 kg, Accélération (a) = 2 m/s²</Text>
              <Text style={styles.stepText}>Force (F) = m × a = 5 × 2 = 10 N</Text>
            </View>
            
            <Text style={styles.solutionText}>
              La force appliquée est <Text style={styles.highlightedText}>F = 10 N</Text>.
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

export default PhysiquePage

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
    borderLeftColor: '#8B5CF6',
  },
  exampleTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#8B5CF6',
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
    color: '#8B5CF6',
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
    backgroundColor: '#8B5CF6',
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
    backgroundColor: '#8B5CF6',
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
