import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import React from 'react'
import { Link } from 'expo-router'
import { useUser } from '../components/UserProvider'
import { useAppTheme } from './_layout'

const ProfileScreen = () => {
  const { user } = useUser();
  const { colors, isDarkMode } = useAppTheme();
  
  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView style={[styles.container, { backgroundColor: colors.background }]} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
          <Link href="/" asChild>
            <TouchableOpacity style={[styles.backButton, { backgroundColor: colors.card }]}>
              <Text style={[styles.backIcon, { color: colors.text }]}>←</Text>
            </TouchableOpacity>
          </Link>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Profil & Suivi</Text>
          <Link href="/settings" asChild>
            <TouchableOpacity style={[styles.settingsButton, { backgroundColor: colors.card }]}>
              <Text style={styles.settingsIcon}>⚙️</Text>
            </TouchableOpacity>
          </Link>
        </View>

        {/* Profile Section */}
        <View style={[styles.profileSection, { backgroundColor: colors.surface }]}>
          <View style={styles.avatarContainer}>
            <View style={[styles.avatar, { backgroundColor: colors.border }]}>
              <Text style={styles.avatarIcon}>👤</Text>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Text style={styles.editIcon}>✏️</Text>
            </TouchableOpacity>
          </View>
          <Text style={[styles.userName, { color: colors.text }]}>{user?.name || 'Utilisateur'}</Text>
          <Text style={[styles.userEmail, { color: colors.textSecondary }]}>{user?.email || 'email@example.com'}</Text>
          <Text style={[styles.userClass, { color: colors.textSecondary }]}>
            {user?.selectedClass === 'ns4' ? 'Nouveau Secondaire 4' : 
             user?.selectedClass === '9af' ? '9ème Année Fondamentale' : 
             'Classe non sélectionnée'}
          </Text>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <View style={styles.statIconContainer1}>
              <Text style={styles.statIcon}>🕐</Text>
            </View>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Temps d'étude</Text>
            <Text style={[styles.statValue, { color: colors.text }]}>0h</Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <View style={styles.statIconContainer2}>
              <Text style={styles.statIcon}>✅</Text>
            </View>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Leçons complétées</Text>
            <Text style={[styles.statValue, { color: colors.text }]}>0</Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <View style={styles.statIconContainer3}>
              <Text style={styles.statIcon}>📊</Text>
            </View>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Moyenne</Text>
            <Text style={[styles.statValue, { color: colors.text }]}>NA</Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <View style={styles.statIconContainer4}>
              <Text style={styles.statIcon}>📈</Text>
            </View>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Progression</Text>
            <Text style={[styles.statValue, { color: colors.text }]}>0%</Text>
          </View>
        </View>

        {/* Progress by Subject */}
        <View style={[styles.progressSection, { backgroundColor: colors.surface }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Progression par matière</Text>
          
          <View style={styles.subjectItem}>
            <Text style={[styles.subjectName, { color: colors.text }]}>Mathématiques</Text>
            <Text style={[styles.subjectPercentage, { color: colors.textSecondary }]}>0%</Text>
            <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
              <View style={[styles.progressFill, { width: '0%', backgroundColor: '#3B82F6' }]} />
            </View>
          </View>

          <View style={styles.subjectItem}>
            <Text style={[styles.subjectName, { color: colors.text }]}>Physique</Text>
            <Text style={[styles.subjectPercentage, { color: colors.textSecondary }]}>0%</Text>
            <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
              <View style={[styles.progressFill, { width: '0%', backgroundColor: '#10B981' }]} />
            </View>
          </View>

          <View style={styles.subjectItem}>
            <Text style={[styles.subjectName, { color: colors.text }]}>Français</Text>
            <Text style={[styles.subjectPercentage, { color: colors.textSecondary }]}>0%</Text>
            <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
              <View style={[styles.progressFill, { width: '0%', backgroundColor: '#F59E0B' }]} />
            </View>
          </View>

          <View style={styles.subjectItem}>
            <Text style={[styles.subjectName, { color: colors.text }]}>Biologie</Text>
            <Text style={[styles.subjectPercentage, { color: colors.textSecondary }]}>0%</Text>
            <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
              <View style={[styles.progressFill, { width: '0%', backgroundColor: '#EF4444' }]} />
            </View>
          </View>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  )
}

export default ProfileScreen

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    paddingTop: 40,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  backIcon: {
    fontSize: 20,
    color: '#333333',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  settingsIcon: {
    fontSize: 18,
    color: '#333333',
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarIcon: {
    fontSize: 40,
    color: '#9CA3AF',
  },
  editButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  editIcon: {
    fontSize: 12,
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 13,
    color: '#9CA3AF',
    marginBottom: 8,
  },
  userClass: {
    fontSize: 14,
    color: '#6B7280',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  statCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statIconContainer1: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statIconContainer2: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#D1FAE5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statIconContainer3: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FEF3C7',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statIconContainer4: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E0E7FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statIcon: {
    fontSize: 20,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 5,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
  },
  progressSection: {
    marginBottom: 100,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 20,
  },
  subjectItem: {
    marginBottom: 20,
  },
  subjectName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  subjectPercentage: {
    position: 'absolute',
    right: 0,
    top: 0,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  bottomSpacing: {
    height: 100,
  },
})