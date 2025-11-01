import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Linking, Alert } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import React from 'react'
import { Link } from 'expo-router'

const PDFLibraryPage = () => {
  const pdfDocuments = [
    {
      id: 1,
      title: 'Programme Nouveau Secondaire 4',
      subject: 'Programme Officiel',
      description: 'Programme complet NS4 - Toutes matières',
      url: 'file:///android_asset/pdfs/Nouveau%20Secondaire%204.pdf',
      localPath: 'assets/pdfs/Nouveau Secondaire 4.pdf',
      icon: '📋',
      color: '#8B5CF6',
      size: '2.9 MB',
      pages: 25
    },
    {
      id: 2,
      title: 'Programme 9ème Année Fondamentale',
      subject: 'Programme Officiel',
      description: 'Programme complet 9e AF - Toutes matières',
      url: 'file:///android_asset/pdfs/Programme%209AF.pdf',
      localPath: 'assets/pdfs/Programme 9AF.pdf',
      icon: '📋',
      color: '#3B82F6',
      size: '1.8 MB',
      pages: 22
    },
    {
      id: 3,
      title: 'Mathématiques 9ème Année',
      subject: 'Mathématiques',
      description: 'Manuel complet de mathématiques 9e AF',
      url: 'file:///android_asset/pdfs/Mathematiques_9eme_annee.pdf',
      localPath: 'assets/pdfs/Mathematiques_9eme_annee.pdf',
      icon: '📐',
      color: '#3B82F6',
      size: '5.2 MB',
      pages: 120
    },
    {
      id: 4,
      title: 'Physique - Programme Détaillé NS4',
      subject: 'Physique',
      description: 'Programme détaillé 4ème année Nouveau Secondaire',
      url: 'file:///android_asset/pdfs/Physique--Programme_Detaille--4eme_annee_Nouveau_Secondaire.pdf',
      localPath: 'assets/pdfs/Physique--Programme_Detaille--4eme_annee_Nouveau_Secondaire.pdf',
      icon: '⚛️',
      color: '#8B5CF6',
      size: '421 KB',
      pages: 95
    },
    {
      id: 5,
      title: 'Littérature Française',
      subject: 'Français',
      description: 'Anthologie des grands auteurs',
      url: 'https://example.com/literature-ns4.pdf',
      icon: '📚',
      color: '#059669',
      size: '4.1 MB',
      pages: 180
    },
    {
      id: 6,
      title: 'Histoire d\'Haïti',
      subject: 'Histoire',
      description: 'De l\'indépendance à nos jours',
      url: 'https://example.com/history-haiti.pdf',
      icon: '🏛️',
      color: '#D97706',
      size: '2.8 MB',
      pages: 150
    },
    {
      id: 7,
      title: 'Chimie - Programme Détaillé NS4',
      subject: 'Chimie',
      description: 'Programme détaillé 4ème année Nouveau Secondaire',
      url: 'file:///android_asset/pdfs/Chimie--Programme_Detaille--4eme_annee_Nouveau_Secondaire.pdf',
      localPath: 'assets/pdfs/Chimie--Programme_Detaille--4eme_annee_Nouveau_Secondaire.pdf',
      icon: '🧪',
      color: '#10B981',
      size: '290 KB',
      pages: 110
    },
    {
      id: 8,
      title: 'Biologie - Programme Détaillé NS4',
      subject: 'Biologie',
      description: 'Programme détaillé 4ème année Nouveau Secondaire',
      url: 'file:///android_asset/pdfs/Biologie--Programme_Detaille--4eme_annee_Nouveau_Secondaire.pdf',
      localPath: 'assets/pdfs/Biologie--Programme_Detaille--4eme_annee_Nouveau_Secondaire.pdf',
      icon: '🧬',
      color: '#059669',
      size: '380 KB',
      pages: 135
    },
    {
      id: 9,
      title: 'Philosophie NS-IV LLA',
      subject: 'Philosophie',
      description: 'Philosophie Nouveau Secondaire IV - LLA',
      url: 'file:///android_asset/pdfs/Philosophie-NS-IV-LLA.pdf',
      localPath: 'assets/pdfs/Philosophie-NS-IV-LLA.pdf',
      icon: '💭',
      color: '#7C3AED',
      size: '1.1 MB',
      pages: 88
    },
    {
      id: 10,
      title: 'Géologie - Programme Détaillé NS4',
      subject: 'Géologie',
      description: 'Programme détaillé 4ème année Nouveau Secondaire',
      url: 'file:///android_asset/pdfs/Geologie--Programme_detaille--4eme_annee_Nouveau_Secondaire.pdf',
      localPath: 'assets/pdfs/Geologie--Programme_detaille--4eme_annee_Nouveau_Secondaire.pdf',
      icon: '🌍',
      color: '#F59E0B',
      size: '300 KB',
      pages: 105
    },
    {
      id: 11,
      title: 'Informatique - Programme Détaillé NS4',
      subject: 'Informatique',
      description: 'Programme détaillé 4ème année Nouveau Secondaire',
      url: 'file:///android_asset/pdfs/Informatique--Programme_detaille--4eme_annee_Nouveau_Secondaire.pdf',
      localPath: 'assets/pdfs/Informatique--Programme_detaille--4eme_annee_Nouveau_Secondaire.pdf',
      icon: '💻',
      color: '#6366F1',
      size: '831 KB',
      pages: 95
    },
    {
      id: 12,
      title: 'EEA - 9ème Année Fondamentale',
      subject: 'EEA',
      description: 'Éducation à l\'Environnement et à l\'Agriculture',
      url: 'file:///android_asset/pdfs/EEA-9AF.pdf',
      localPath: 'assets/pdfs/EEA-9AF.pdf',
      icon: '🌱',
      color: '#10B981',
      size: '382 KB',
      pages: 45
    }
  ]

  const openPDF = async (pdf: any) => {
    try {
      // Try to open the PDF file
      const supported = await Linking.canOpenURL(pdf.url);
      if (supported) {
        await Linking.openURL(pdf.url);
      } else {
        // Fallback: show file location
        Alert.alert(
          `${pdf.title}`,
          `Le document est disponible dans:\n${pdf.localPath || pdf.url}\n\nTaille: ${pdf.size}`,
          [
            { text: 'OK' },
            { 
              text: 'Copier le chemin', 
              onPress: () => {
                // In a real app, this would copy to clipboard
                Alert.alert('Chemin copié', pdf.localPath || pdf.url);
              }
            }
          ]
        );
      }
    } catch (error) {
      Alert.alert(
        'Document disponible',
        `Le fichier "${pdf.title}" se trouve dans:\n${pdf.localPath || 'assets/pdfs/'}\n\nTaille: ${pdf.size}`,
        [{ text: 'OK' }]
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <Link href="/ns4-courses" asChild>
              <TouchableOpacity style={styles.backButton}>
                <Text style={styles.backIcon}>←</Text>
              </TouchableOpacity>
            </Link>
            <View style={styles.headerContent}>
              <Text style={styles.headerTitle}>Bibliothèque PDF</Text>
              <Text style={styles.headerSubtitle}>Documents et manuels</Text>
            </View>
          </View>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{pdfDocuments.length}</Text>
              <Text style={styles.statLabel}>Documents</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{pdfDocuments.reduce((acc, doc) => acc + doc.pages, 0)}</Text>
              <Text style={styles.statLabel}>Pages</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{new Set(pdfDocuments.map(doc => doc.subject)).size}</Text>
              <Text style={styles.statLabel}>Matières</Text>
            </View>
          </View>
        </View>

        {/* PDF Documents List */}
        <View style={styles.documentsList}>
          {pdfDocuments.map((pdf) => (
            <TouchableOpacity 
              key={pdf.id} 
              style={styles.documentCard}
              onPress={() => openPDF(pdf)}
            >
              <View style={styles.documentHeader}>
                <View style={[styles.documentIcon, { backgroundColor: pdf.color }]}>
                  <Text style={styles.documentEmoji}>{pdf.icon}</Text>
                </View>
                <View style={styles.documentInfo}>
                  <Text style={styles.documentTitle}>{pdf.title}</Text>
                  <Text style={styles.documentSubject}>{pdf.subject}</Text>
                  <Text style={styles.documentDescription}>{pdf.description}</Text>
                </View>
                <View style={styles.documentActions}>
                  <View style={styles.pdfBadge}>
                    <Text style={styles.pdfBadgeText}>PDF</Text>
                  </View>
                </View>
              </View>
              
              <View style={styles.documentFooter}>
                <View style={styles.documentMeta}>
                  <Text style={styles.metaText}>📄 {pdf.pages} pages</Text>
                  <Text style={styles.metaText}>💾 {pdf.size}</Text>
                </View>
                <View style={styles.downloadButton}>
                  <Text style={styles.downloadText}>Ouvrir</Text>
                  <Text style={styles.downloadIcon}>📖</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <Link href="/" asChild>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>🏠</Text>
            <Text style={styles.navLabel}>Accueil</Text>
          </TouchableOpacity>
        </Link>
        <Link href="/ns4-courses" asChild>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>📚</Text>
            <Text style={styles.navLabel}>Cours</Text>
          </TouchableOpacity>
        </Link>
        <View style={[styles.navItem, styles.activeNavItem]}>
          <Text style={styles.navIcon}>📄</Text>
          <Text style={[styles.navLabel, styles.activeNavLabel]}>PDF</Text>
        </View>
        <Link href="/profile" asChild>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>👤</Text>
            <Text style={styles.navLabel}>Profil</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </SafeAreaView>
  )
}

export default PDFLibraryPage

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  container: {
    flex: 1,
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  backButton: {
    marginTop: 30,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  backIcon: {
    fontSize: 18,
    color: '#374151',
  },
  headerContent: {
    marginTop: 30,
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#F9FAFB',
    borderRadius: 15,
    paddingVertical: 15,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  documentsList: {
    padding: 20,
  },
  documentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  documentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  documentIcon: {
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  documentEmoji: {
    fontSize: 24,
  },
  documentInfo: {
    flex: 1,
  },
  documentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  documentSubject: {
    fontSize: 12,
    color: '#3B82F6',
    fontWeight: '600',
    marginBottom: 4,
  },
  documentDescription: {
    fontSize: 14,
    color: '#6B7280',
  },
  documentActions: {
    alignItems: 'flex-end',
  },
  pdfBadge: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  pdfBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  documentFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 15,
  },
  documentMeta: {
    flexDirection: 'row',
    gap: 15,
  },
  metaText: {
    fontSize: 12,
    color: '#6B7280',
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF4FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  downloadText: {
    fontSize: 12,
    color: '#3B82F6',
    fontWeight: '600',
    marginRight: 4,
  },
  downloadIcon: {
    fontSize: 12,
  },
  bottomSpacing: {
    height: 100,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  navItem: {
    alignItems: 'center',
    flex: 1,
  },
  activeNavItem: {
    backgroundColor: '#EBF4FF',
    borderRadius: 12,
    paddingVertical: 8,
  },
  navIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  navLabel: {
    fontSize: 10,
    color: '#666666',
  },
  activeNavLabel: {
    color: '#3B82F6',
    fontWeight: '600',
  },
})
