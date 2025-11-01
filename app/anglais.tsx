import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import React from 'react'
import { Link } from 'expo-router'

const AnglaisPage = () => {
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
            <Text style={styles.headerTitle}>Anglais</Text>
          </View>
          <TouchableOpacity style={styles.bookmarkButton}>
            <Text style={styles.bookmarkIcon}>🔖</Text>
          </TouchableOpacity>
        </View>

        {/* Chapter Title */}
        <View style={styles.chapterSection}>
          <Text style={styles.chapterTitle}>Chapter 7: Present Simple Tense</Text>
          
          <Text style={styles.chapterDescription}>
            In this chapter, we will learn about the present simple tense, its formation, usage, and common expressions. This tense is fundamental for describing habits, facts, and general truths.
          </Text>
        </View>

        {/* Resume Section */}
        <View style={styles.resumeSection}>
          <Text style={styles.sectionTitle}>Summary</Text>
          
          <Text style={styles.resumeText}>
            The present simple tense is used to describe habitual actions, general truths, and permanent situations. It is formed with the base form of the verb, adding -s or -es for third person singular.
          </Text>
          
          <Text style={styles.resumeText}>
            For negative sentences, we use "do not" (don't) or "does not" (doesn't). For questions, we use "do" or "does" at the beginning of the sentence.
          </Text>
          
          <View style={styles.exampleBox}>
            <Text style={styles.exampleTitle}>Example:</Text>
            <Text style={styles.exampleEquation}>Present Simple conjugation:</Text>
            
            <View style={styles.stepsContainer}>
              <Text style={styles.stepText}>I/You/We/They work</Text>
              <Text style={styles.stepText}>He/She/It works</Text>
            </View>
          </View>
        </View>

        {/* Video Section */}
        <View style={styles.videoSection}>
          <View style={styles.videoHeader}>
            <Text style={styles.videoIcon}>🎬</Text>
            <Text style={styles.videoTitle}>Explanatory Video</Text>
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
          <Text style={styles.sectionTitle}>Grammar Exercises</Text>
          <Text style={styles.resolutionDescription}>
            Practice exercises to master the present simple tense.
          </Text>
          
          <TouchableOpacity style={styles.youtubeButton}>
            <Text style={styles.youtubeIcon}>▶</Text>
            <Text style={styles.youtubeText}>Watch on YouTube</Text>
          </TouchableOpacity>
        </View>

        {/* Quiz Section */}
        <View style={styles.quizSection}>
          <Text style={styles.quizTitle}>Test your knowledge!</Text>
          <Text style={styles.quizDescription}>
            Take a quick quiz on this chapter.
          </Text>
          
          <TouchableOpacity style={styles.quizButton}>
            <Text style={styles.quizButtonText}>Start Quiz</Text>
          </TouchableOpacity>
        </View>

        {/* Offline Notice */}
        <View style={styles.offlineNotice}>
          <Text style={styles.offlineIcon}>✅</Text>
          <Text style={styles.offlineText}>Content available offline</Text>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  )
}

export default AnglaisPage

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
    borderLeftColor: '#0891B2',
  },
  exampleTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0891B2',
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
    backgroundColor: '#0891B2',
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
    backgroundColor: '#0891B2',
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
