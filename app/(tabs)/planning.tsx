import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Link, router } from 'expo-router'
import { useAppTheme } from '../_layout'

const PlanningPage = () => {
  const { colors, isDarkMode } = useAppTheme()
  const [selectedDay, setSelectedDay] = useState(3)

  const weekDays = [
    { day: 'Lun', date: '28', isToday: false, hasEvents: 2 },
    { day: 'Mar', date: '29', isToday: false, hasEvents: 1 },
    { day: 'Mer', date: '30', isToday: false, hasEvents: 3 },
    { day: 'Jeu', date: '31', isToday: true, hasEvents: 4 },
    { day: 'Ven', date: '1', isToday: false, hasEvents: 2 },
    { day: 'Sam', date: '2', isToday: false, hasEvents: 0 },
    { day: 'Dim', date: '3', isToday: false, hasEvents: 1 },
  ]

  const upcomingTasks = [
    { id: 1, title: 'Révision Mathématiques', time: '14:00 - 16:00', subject: 'Math', color: '#60a5fa', icon: '📐', priority: 'high', duration: '2h' },
    { id: 2, title: 'Devoir de Français', time: '16:30 - 17:30', subject: 'Français', color: '#a78bfa', icon: '📝', priority: 'medium', duration: '1h' },
    { id: 3, title: 'Étude de Physique', time: '18:00 - 19:00', subject: 'Physique', color: '#4ade80', icon: '⚛️', priority: 'low', duration: '1h' },
    { id: 4, title: 'Lecture Histoire', time: '19:30 - 20:30', subject: 'Histoire', color: '#fbbf24', icon: '📚', priority: 'medium', duration: '1h' },
  ]

  const studyStats = [
    { label: 'Heures cette semaine', value: '0h', progress: 0, icon: '⏱️', gradient: ['#93c5fd', '#60a5fa'] as const },
    { label: 'Tâches complétées', value: '0/0', progress: 0, icon: '✅', gradient: ['#86efac', '#4ade80'] as const },
    { label: 'Objectif du mois', value: '0%', progress: 0, icon: '🎯', gradient: ['#fcd34d', '#fbbf24'] as const },
  ]

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView style={[styles.container, { backgroundColor: colors.background }]} showsVerticalScrollIndicator={false}>
        {/* Header with Gradient */}
        <LinearGradient
          colors={isDarkMode ? ['#6366f1', '#4f46e5', '#4338ca'] : ['#a5b4fc', '#818cf8', '#6366f1']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.headerGradient}
        >
          <Text style={styles.headerTitle}>Planning</Text>
          <Text style={styles.headerSubtitle}>Organisez votre temps d'étude</Text>
        </LinearGradient>

        {/* Study Stats */}
        <View style={styles.statsContainer}>
          {studyStats.map((stat, index) => (
            <View 
              key={index} 
              style={[styles.statCard, { backgroundColor: isDarkMode ? '#1e293b' : '#ffffff' }]}
            >
              <LinearGradient
                colors={stat.gradient}
                style={styles.statIconGradient}
              >
                <Text style={styles.statIcon}>{stat.icon}</Text>
              </LinearGradient>
              <Text style={[styles.statValue, { color: colors.text }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Calendar Week View */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Cette semaine</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.weekScroll} contentContainerStyle={styles.weekScrollContent}>
          {weekDays.map((day, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => setSelectedDay(index)}
              style={[
                styles.dayCard,
                { backgroundColor: isDarkMode ? '#1e293b' : '#ffffff' },
                selectedDay === index && [styles.dayCardSelected, { backgroundColor: isDarkMode ? '#a78bfa' : '#c7d2fe' }],
                day.isToday && { borderWidth: 2, borderColor: isDarkMode ? '#a78bfa' : '#c7d2fe' },
              ]}
              activeOpacity={0.8}
            >
              <Text style={[styles.dayLabel, { color: colors.textSecondary }, selectedDay === index && styles.dayLabelSelected]}>{day.day}</Text>
              <Text style={[styles.dayDate, { color: colors.text }, selectedDay === index && styles.dayDateSelected]}>{day.date}</Text>
              {day.isToday && <View style={styles.todayDot} />}
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Upcoming Tasks */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Tâches à venir</Text>
          <TouchableOpacity>
            <Text style={[styles.addButton, { color: isDarkMode ? '#818cf8' : '#6366f1' }]}>+ Ajouter</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tasksContainer}>
          {upcomingTasks.map((task, index) => (
            <TouchableOpacity
              key={task.id}
              style={[styles.taskCard, { backgroundColor: isDarkMode ? '#1e293b' : '#ffffff' }]}
              activeOpacity={0.7}
            >
              <View style={[styles.taskColorBar, { backgroundColor: task.color }]} />
              
              <Text style={styles.taskIcon}>{task.icon}</Text>
              
              <View style={styles.taskContent}>
                <Text style={[styles.taskTitle, { color: colors.text }]}>{task.title}</Text>
                <Text style={[styles.taskTime, { color: colors.textSecondary }]}>{task.time}</Text>
              </View>
              
              <TouchableOpacity style={styles.taskCheckbox}>
                <View style={[styles.checkbox, { borderColor: task.color }]} />
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Actions rapides</Text>
        </View>

        <View style={styles.actionsGrid}>
          <TouchableOpacity 
            style={[styles.actionCard, { backgroundColor: isDarkMode ? '#1e293b' : '#ffffff' }]}
            activeOpacity={0.7}
          >
            <LinearGradient
              colors={['#93c5fd', '#60a5fa']}
              style={styles.actionIconContainer}
            >
              <Text style={styles.actionIcon}>📚</Text>
            </LinearGradient>
            <Text style={[styles.actionTitle, { color: colors.text }]}>Nouvelle session</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.actionCard, { backgroundColor: isDarkMode ? '#1e293b' : '#ffffff' }]}
            activeOpacity={0.7}
          >
            <LinearGradient
              colors={['#c4b5fd', '#a78bfa']}
              style={styles.actionIconContainer}
            >
              <Text style={styles.actionIcon}>🎯</Text>
            </LinearGradient>
            <Text style={[styles.actionTitle, { color: colors.text }]}>Nouvel objectif</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.actionCard, { backgroundColor: isDarkMode ? '#1e293b' : '#ffffff' }]}
            activeOpacity={0.7}
          >
            <LinearGradient
              colors={['#86efac', '#4ade80']}
              style={styles.actionIconContainer}
            >
              <Text style={styles.actionIcon}>📊</Text>
            </LinearGradient>
            <Text style={[styles.actionTitle, { color: colors.text }]}>Voir stats</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
      
      {/* Floating Add Button */}
      <TouchableOpacity 
        style={styles.floatingButton}
        activeOpacity={0.9}
        onPress={() => {
          // Add new task functionality
          console.log('Add new task');
        }}
      >
        <LinearGradient
          colors={isDarkMode ? ['#a78bfa', '#8b5cf6'] : ['#c7d2fe', '#a78bfa']}
          style={styles.floatingButtonGradient}
        >
          <Text style={styles.floatingButtonText}>+</Text>
        </LinearGradient>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

export default PlanningPage

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  headerGradient: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 32,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#ffffff',
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 14,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    borderRadius: 18,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  statIconGradient: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  statIcon: {
    fontSize: 22,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 2,
    letterSpacing: 0.2,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 20,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '700',
  },
  addButton: {
    fontSize: 14,
    fontWeight: '700',
  },
  weekScroll: {
    marginBottom: 32,
  },
  weekScrollContent: {
    paddingHorizontal: 24,
    gap: 12,
  },
  dayCard: {
    width: 76,
    height: 76,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
    position: 'relative',
  },
  dayCardSelected: {
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  dayLabel: {
    fontSize: 10,
    fontWeight: '600',
    marginBottom: 4,
  },
  dayLabelSelected: {
    color: 'rgba(255, 255, 255, 0.9)',
  },
  dayDate: {
    fontSize: 16,
    fontWeight: '800',
  },
  dayDateSelected: {
    color: '#ffffff',
  },
  todayDot: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#10b981',
  },
  tasksContainer: {
    paddingHorizontal: 24,
    gap: 16,
    marginBottom: 32,
  },
  taskCard: {
    borderRadius: 18,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    position: 'relative',
    overflow: 'hidden',
  },
  taskColorBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 5,
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
  },
  taskIcon: {
    fontSize: 28,
    marginRight: 16,
    marginLeft: 4,
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  taskTime: {
    fontSize: 13,
    fontWeight: '500',
  },
  taskCheckbox: {
    marginLeft: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 2,
  },
  actionsGrid: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 14,
    marginBottom: 32,
  },
  actionCard: {
    flex: 1,
    borderRadius: 18,
    padding: 18,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  actionIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  actionIcon: {
    fontSize: 28,
  },
  actionTitle: {
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  bottomSpacing: {
    height: 40,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 90,
    right: 20,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
  },
  floatingButtonGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingButtonText: {
    fontSize: 32,
    color: '#ffffff',
    fontWeight: '300',
    marginTop: -4,
  },
})