import React, { useState } from 'react'
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useAppTheme } from '../_layout'
import { useUser } from '../../components/UserProvider'

interface Grade {
  subject: string
  icon: string
  color: string
  grades: {
    type: string
    score: number
    maxScore: number
    date: string
    coefficient: number
  }[]
}

const GradesPage = () => {
  const { colors, isDarkMode } = useAppTheme()
  const { user } = useUser()
  const [selectedPeriod, setSelectedPeriod] = useState('T1')

  const periods = ['T1', 'T2', 'T3']

  // Sample grades data - All grades reset to zero (empty)
  const gradesData: Grade[] = [
    {
      subject: 'Mathématiques',
      icon: '📐',
      color: '#3B82F6',
      grades: []
    },
    {
      subject: 'Physique',
      icon: '⚛️',
      color: '#8B5CF6',
      grades: []
    },
    {
      subject: 'Français',
      icon: '📚',
      color: '#F59E0B',
      grades: []
    },
    {
      subject: 'Biologie',
      icon: '🧬',
      color: '#10B981',
      grades: []
    },
    {
      subject: 'Chimie',
      icon: '🧪',
      color: '#EC4899',
      grades: []
    },
    {
      subject: 'Anglais',
      icon: '🇬🇧',
      color: '#06B6D4',
      grades: []
    },
  ]

  const calculateAverage = (grades: Grade['grades']) => {
    if (grades.length === 0) return 0
    const totalPoints = grades.reduce((sum, g) => sum + (g.score / g.maxScore) * 20 * g.coefficient, 0)
    const totalCoef = grades.reduce((sum, g) => sum + g.coefficient, 0)
    return totalPoints / totalCoef
  }

  const calculateGeneralAverage = () => {
    const averages = gradesData.map(subject => calculateAverage(subject.grades))
    const validAverages = averages.filter(avg => avg > 0)
    if (validAverages.length === 0) return 0
    return validAverages.reduce((sum, avg) => sum + avg, 0) / validAverages.length
  }

  const getGradeColor = (percentage: number) => {
    if (percentage >= 90) return '#10B981'
    if (percentage >= 75) return '#3B82F6'
    if (percentage >= 60) return '#F59E0B'
    return '#EF4444'
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Notes</Text>
          <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
            {user?.selectedClass === 'ns4' ? 'NS4' : '9e AF'}
          </Text>
        </View>

        {/* Period Selector */}
        <View style={styles.periodSelector}>
          {periods.map((period) => (
            <TouchableOpacity
              key={period}
              style={[
                styles.periodButton,
                { 
                  backgroundColor: selectedPeriod === period ? colors.primary : colors.surface,
                  borderWidth: 1,
                  borderColor: selectedPeriod === period ? colors.primary : colors.border,
                }
              ]}
              onPress={() => setSelectedPeriod(period)}
            >
              <Text style={[
                styles.periodText,
                { color: selectedPeriod === period ? '#FFFFFF' : colors.textSecondary }
              ]}>
                {period}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* General Average Card */}
        <View style={[styles.averageCard, { backgroundColor: colors.surface }]}>
          <Text style={[styles.averageLabel, { color: colors.textSecondary }]}>
            Moyenne Générale
          </Text>
          <View style={styles.averageContent}>
            <Text style={[styles.averageValue, { color: colors.text }]}>
              {calculateGeneralAverage().toFixed(1)}
            </Text>
            <Text style={[styles.averageMax, { color: colors.textSecondary }]}>/20</Text>
          </View>
        </View>

        {/* Grades by Subject */}
        <View style={styles.gradesSection}>
          {gradesData.map((subject, index) => {
            const average = calculateAverage(subject.grades)

            return (
              <TouchableOpacity 
                key={index} 
                style={[styles.subjectCard, { backgroundColor: colors.surface }]}
                activeOpacity={0.7}
              >
                <View style={styles.subjectHeader}>
                  <View style={[styles.subjectIcon, { backgroundColor: subject.color + '15' }]}>
                    <Text style={styles.subjectIconText}>{subject.icon}</Text>
                  </View>
                  <View style={styles.subjectInfo}>
                    <Text style={[styles.subjectName, { color: colors.text }]}>
                      {subject.subject}
                    </Text>
                    <Text style={[styles.gradeCount, { color: colors.textSecondary }]}>
                      {subject.grades.length === 0 ? 'Aucune note' : `${subject.grades.length} note${subject.grades.length > 1 ? 's' : ''}`}
                    </Text>
                  </View>
                  <Text style={[styles.averageNumber, { color: average > 0 ? subject.color : colors.textTertiary }]}>
                    {average > 0 ? average.toFixed(1) : '—'}
                  </Text>
                </View>
              </TouchableOpacity>
            )
          })}
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  header: {
    paddingTop: 16,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    fontWeight: '500',
  },
  periodSelector: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  periodText: {
    fontSize: 13,
    fontWeight: '600',
  },
  averageCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  averageLabel: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  averageContent: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  averageValue: {
    fontSize: 40,
    fontWeight: '700',
    letterSpacing: -1,
  },
  averageMax: {
    fontSize: 20,
    fontWeight: '600',
    marginLeft: 4,
    opacity: 0.5,
  },
  gradesSection: {
    gap: 10,
  },
  subjectCard: {
    borderRadius: 14,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  subjectHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  subjectIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  subjectIconText: {
    fontSize: 22,
  },
  subjectInfo: {
    flex: 1,
    gap: 2,
  },
  subjectName: {
    fontSize: 16,
    fontWeight: '600',
  },
  gradeCount: {
    fontSize: 12,
    fontWeight: '500',
  },
  averageNumber: {
    fontSize: 24,
    fontWeight: '700',
  },
  bottomSpacing: {
    height: 80,
  },
})

export default GradesPage
