import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import PDFDocumentPicker from '../components/PDFDocumentPicker';

const PDFTestPage = () => {
  const handleDocumentSelected = (document: any) => {
    console.log('Document selected:', document);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Link href="/" asChild>
            <TouchableOpacity style={styles.backButton}>
              <Text style={styles.backIcon}>←</Text>
            </TouchableOpacity>
          </Link>
          <Text style={styles.headerTitle}>Test PDF</Text>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <Text style={styles.title}>Sélecteur de Documents PDF</Text>
          <Text style={styles.description}>
            Testez la fonctionnalité de sélection et d'ouverture de documents PDF
          </Text>

          <PDFDocumentPicker 
            onDocumentSelected={handleDocumentSelected}
            style={styles.picker}
          />

          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>ℹ️ Instructions:</Text>
            <Text style={styles.infoText}>
              • Cliquez sur "Sélectionner un PDF" pour choisir un document{'\n'}
              • Le document sera affiché avec ses informations{'\n'}
              • Cliquez sur "Ouvrir" pour visualiser le PDF{'\n'}
              • Compatible avec tous les fichiers PDF
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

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
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  backButton: {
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
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 10,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  picker: {
    marginBottom: 30,
  },
  infoBox: {
    backgroundColor: '#EBF4FF',
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
});

export default PDFTestPage;
