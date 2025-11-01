import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUser } from '../components/UserProvider';
import ClassSelectionModal from '../components/ClassSelectionModal';
import { router } from 'expo-router';

const ClassDemoPage = () => {
  const { user, logout, isClassLocked } = useUser();
  const [showModal, setShowModal] = useState(false);

  const handleReset = () => {
    Alert.alert(
      'Réinitialiser le système',
      'Cela va vous déconnecter et effacer votre sélection de classe. Voulez-vous continuer?',
      [
        { text: 'Annuler', style: 'cancel' },
        { 
          text: 'Réinitialiser', 
          style: 'destructive',
          onPress: async () => {
            await logout();
          }
        }
      ]
    );
  };

  const handleAccessClass = () => {
    if (user.selectedClass === 'ns4') {
      router.push('/ns4-courses');
    } else if (user.selectedClass === '9af') {
      router.push('/subjects');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>🎓 Système de Sélection de Classe</Text>
        
        <View style={styles.statusCard}>
          <Text style={styles.statusTitle}>État actuel:</Text>
          <Text style={styles.statusText}>
            Utilisateur: {user.fullName || 'Non connecté'}
          </Text>
          <Text style={styles.statusText}>
            Classe: {user.selectedClass ? 
              (user.selectedClass === 'ns4' ? 'Nouveau Secondaire 4' : '9ème Année Fondamentale') : 
              'Aucune classe sélectionnée'
            }
          </Text>
          <Text style={styles.statusText}>
            Verrouillage: {isClassLocked ? '🔒 Verrouillé' : '🔓 Ouvert'}
          </Text>
        </View>

        <View style={styles.buttonsContainer}>
          {!user.selectedClass && (
            <TouchableOpacity 
              style={styles.selectButton}
              onPress={() => setShowModal(true)}
            >
              <Text style={styles.buttonText}>Choisir une classe</Text>
            </TouchableOpacity>
          )}

          {user.selectedClass && (
            <TouchableOpacity 
              style={styles.accessButton}
              onPress={handleAccessClass}
            >
              <Text style={styles.buttonText}>
                Accéder à mes cours ({user.selectedClass === 'ns4' ? 'NS4' : '9AF'})
              </Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity 
            style={styles.resetButton}
            onPress={handleReset}
          >
            <Text style={styles.resetButtonText}>Réinitialiser le système</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.homeButton}
            onPress={() => router.push('/')}
          >
            <Text style={styles.buttonText}>Retour à l'accueil</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>ℹ️ Comment ça fonctionne:</Text>
          <Text style={styles.infoText}>
            1. Choisissez votre classe via le modal de sélection
          </Text>
          <Text style={styles.infoText}>
            2. Confirmez votre choix (attention: irréversible!)
          </Text>
          <Text style={styles.infoText}>
            3. Accédez uniquement aux cours de votre classe
          </Text>
          <Text style={styles.infoText}>
            4. Les autres classes sont verrouillées définitivement
          </Text>
        </View>
      </View>

      <ClassSelectionModal
        visible={showModal}
        onClose={() => setShowModal(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333333',
  },
  statusCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
  },
  statusText: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 8,
  },
  buttonsContainer: {
    marginBottom: 20,
  },
  selectButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
  },
  accessButton: {
    backgroundColor: '#10B981',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
  },
  resetButton: {
    backgroundColor: '#EF4444',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
  },
  homeButton: {
    backgroundColor: '#6B7280',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  resetButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  infoCard: {
    backgroundColor: '#EBF8FF',
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E40AF',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#1E40AF',
    marginBottom: 8,
    lineHeight: 20,
  },
});

export default ClassDemoPage;
