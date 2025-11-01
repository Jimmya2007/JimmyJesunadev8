import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import React, { useState } from 'react'
import { Link, router } from 'expo-router'
import { useUser } from '../components/UserProvider'
import { useAppTheme } from './_layout'

const Home = () => {
  const { signup, loading } = useUser();
  const { colors } = useAppTheme();
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSignup = async () => {
    // Simple validation - just check if fields are filled
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Champs manquants', 'Veuillez remplir tous les champs')
      return
    }

    try {
      // Créer le compte
      const success = await signup(email, password, fullName);
      if (success) {
        Alert.alert('Compte créé!', 'Votre compte a été créé avec succès. Choisissez maintenant votre classe.', [
          { text: 'Continuer', onPress: () => router.replace('/') }
        ]);
      } else {
        Alert.alert('Erreur', 'Impossible de créer le compte. Veuillez réessayer.')
      }
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de créer le compte. Vérifiez votre connexion internet.')
    }
  }

  const handleGoogleSignup = () => {
    Alert.alert('Google', 'Continuer avec Google')
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.card, { backgroundColor: colors.surface }]}>
        {/* Logo and Title */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Text style={styles.logoIcon}>🎓</Text>
            </View>
            <Text style={[styles.brandName, { color: colors.text }]}>9&Bacc</Text>
          </View>
          
          <Text style={[styles.title, { color: colors.text }]}>Inscription</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Créez votre compte pour continuer</Text>
        </View>
        
        {/* Form */}
        <View style={styles.formContainer}>
          <Text style={[styles.label, { color: colors.text }]}>Nom</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
            placeholder="Entrez votre nom"
            placeholderTextColor={colors.textTertiary}
            value={fullName}
            onChangeText={setFullName}
            autoCapitalize="words"
          />
          
          <Text style={[styles.label, { color: colors.text }]}>Nom d'utilisateur</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
            placeholder="Choisissez un nom d'utilisateur"
            placeholderTextColor={colors.textTertiary}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />
          
          <Text style={[styles.label, { color: colors.text }]}>Mot de passe</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
            placeholder="••••••••"
            placeholderTextColor={colors.textTertiary}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          
          <TouchableOpacity 
            style={[styles.signupButton, { backgroundColor: colors.primary }, loading && styles.disabledButton]} 
            onPress={handleSignup}
            disabled={loading}
          >
            <Text style={styles.signupButtonText}>
              {loading ? 'Inscription...' : 'S\'inscrire'}
            </Text>
          </TouchableOpacity>
          
          <Text style={[styles.orText, { color: colors.textSecondary }]}>ou</Text>
          
          <TouchableOpacity style={[styles.googleButton, { backgroundColor: colors.card, borderColor: colors.border }]} onPress={handleGoogleSignup}>
            <Text style={styles.googleIcon}>G</Text>
            <Text style={[styles.googleButtonText, { color: colors.text }]}>Continuer avec Google</Text>
          </TouchableOpacity>
          
          <View style={styles.loginLinkContainer}>
            <Text style={[styles.loginText, { color: colors.textSecondary }]}>Déjà un compte ? </Text>
            <Link href="/login">
              <Text style={[styles.loginLink, { color: colors.primary }]}>Se connecter</Text>
            </Link>
          </View>
        </View>
        </View>
      </View>
    </SafeAreaView>
  )
}

export default Home

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    borderRadius: 20,
    padding: 30,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    
   
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    backgroundColor: '#4A90E2',
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  logoIcon: {
    fontSize: 20,
    color: '#FFFFFF',
  },
  disabledButton: {
    backgroundColor: '#CCCCCC',
    opacity: 0.6,
  },
  brandName: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
  },
  formContainer: {
    width: '100%',
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 20,
  },
  signupButton: {
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  signupButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  orText: {
    textAlign: 'center',
    fontSize: 14,
    marginBottom: 20,
  },
  googleButton: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 30,
  },
  googleIcon: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4285F4',
    marginRight: 10,
  },
  googleButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
  loginLinkContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    fontSize: 14,
  },
  loginLink: {
    fontSize: 14,
    fontWeight: '500',
  },
})