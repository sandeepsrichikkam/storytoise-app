import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

export default function GetStartedScreen() {
  const router = useRouter();

  const handleGetStarted = () => {
    router.push('/login');
  };

  return (
    <LinearGradient
      colors={['#FFA85C', '#FF9A4D']}
      style={styles.container}
    >
      <View style={styles.content}>
        {/* Tortoise Icon */}
        <Image
          source={require('@/assets/images/tortoise-icon.jpeg')}
          style={styles.icon}
          resizeMode="contain"
        />

        {/* Title */}
        <Text style={styles.title}>STORYRISE</Text>

        {/* Tagline */}
        <Text style={styles.tagline}>
          Where stories grow with you 🌱
        </Text>

        {/* Description */}
        <Text style={styles.description}>
          Discover magical stories come to life.{'\n'}
          Read, bond, imagine and grow together!
        </Text>

        {/* Get Started Button */}
        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed
          ]}
          onPress={handleGetStarted}
        >
          <Text style={styles.buttonText}>Get Started →</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  icon: {
    width: 180,
    height: 180,
    marginBottom: 30,
  },
  title: {
    fontSize: 48,
    fontWeight: '900',
    color: '#2D2D2D',
    letterSpacing: 2,
    marginBottom: 20,
  },
  tagline: {
    fontSize: 24,
    fontWeight: '600',
    color: '#2D2D2D',
    marginBottom: 30,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#3D3D3D',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 50,
  },
  button: {
    backgroundColor: '#FF7A3D',
    paddingHorizontal: 50,
    paddingVertical: 18,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
