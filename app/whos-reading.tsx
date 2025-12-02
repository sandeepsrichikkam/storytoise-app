import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

interface Child {
  id: string;
  name: string;
  ageGroup: string;
  avatar: string;
}

const AVATARS = ['🦁', '🐼', '🦊', '🐰', '🐯', '🐨', '🐸', '🦄', '🐶', '🐻', '🐻‍❄️', '🐷'];
const AGE_GROUPS = ['0-2 years', '3-5 years', '6-8 years', '9-12 years'];

export default function WhosReadingScreen() {
  const router = useRouter();
  const [children, setChildren] = useState<Child[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [childName, setChildName] = useState('');
  const [selectedAgeGroup, setSelectedAgeGroup] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('🦁');
  const [showAgeDropdown, setShowAgeDropdown] = useState(false);

  useEffect(() => {
    loadChildren();
  }, []);

  const loadChildren = async () => {
    try {
      const stored = await AsyncStorage.getItem('children');
      if (stored) {
        setChildren(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading children:', error);
    }
  };

  const saveChildren = async (updatedChildren: Child[]) => {
    try {
      await AsyncStorage.setItem('children', JSON.stringify(updatedChildren));
      setChildren(updatedChildren);
    } catch (error) {
      console.error('Error saving children:', error);
    }
  };

  const handleAddChild = () => {
    if (!childName.trim()) {
      Alert.alert('Error', 'Please enter a name');
      return;
    }
    if (!selectedAgeGroup) {
      Alert.alert('Error', 'Please select an age group');
      return;
    }

    const newChild: Child = {
      id: Date.now().toString(),
      name: childName.trim(),
      ageGroup: selectedAgeGroup,
      avatar: selectedAvatar,
    };

    const updatedChildren = [...children, newChild];
    saveChildren(updatedChildren);

    setModalVisible(false);
    setChildName('');
    setSelectedAgeGroup('');
    setSelectedAvatar('🦁');
  };

  const handleSelectChild = (child: Child) => {
    router.push('/books');
  };

  return (
    <LinearGradient colors={['#FFA85C', '#FF9A4D']} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Who's Reading?</Text>
        <Pressable style={styles.settingsButton}>
          <Ionicons name="settings-outline" size={28} color="#2D2D2D" />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Pressable
          style={({ pressed }) => [styles.addCard, pressed && styles.cardPressed]}
          onPress={() => setModalVisible(true)}
        >
          <Ionicons name="add" size={60} color="#666" />
          <Text style={styles.addText}>Add Child</Text>
        </Pressable>

        {children.map((child) => (
          <Pressable
            key={child.id}
            style={({ pressed }) => [styles.childCard, pressed && styles.cardPressed]}
            onPress={() => handleSelectChild(child)}
          >
            <Text style={styles.avatar}>{child.avatar}</Text>
            <Text style={styles.childName}>{child.name}</Text>
            <Text style={styles.ageGroup}>{child.ageGroup}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Create Child Profile</Text>
              <Pressable onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={28} color="#666" />
              </Pressable>
            </View>

            <ScrollView>
              <Text style={styles.label}>Child's Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter name"
                value={childName}
                onChangeText={setChildName}
              />

              <Text style={styles.label}>Age Group</Text>
              <Pressable
                style={styles.dropdown}
                onPress={() => setShowAgeDropdown(!showAgeDropdown)}
              >
                <Text style={selectedAgeGroup ? styles.dropdownText : styles.dropdownPlaceholder}>
                  {selectedAgeGroup || 'Select age group'}
                </Text>
                <Ionicons name="chevron-down" size={20} color="#666" />
              </Pressable>

              {showAgeDropdown && (
                <View style={styles.dropdownList}>
                  {AGE_GROUPS.map((age) => (
                    <Pressable
                      key={age}
                      style={styles.dropdownItem}
                      onPress={() => {
                        setSelectedAgeGroup(age);
                        setShowAgeDropdown(false);
                      }}
                    >
                      <Text style={styles.dropdownItemText}>{age}</Text>
                    </Pressable>
                  ))}
                </View>
              )}

              <Text style={styles.label}>Choose Avatar</Text>
              <View style={styles.avatarGrid}>
                {AVATARS.map((avatar) => (
                  <Pressable
                    key={avatar}
                    style={[
                      styles.avatarOption,
                      selectedAvatar === avatar && styles.avatarSelected,
                    ]}
                    onPress={() => setSelectedAvatar(avatar)}
                  >
                    <Text style={styles.avatarEmoji}>{avatar}</Text>
                  </Pressable>
                ))}
              </View>

              <Pressable style={styles.createButton} onPress={handleAddChild}>
                <Text style={styles.createButtonText}>Create Profile</Text>
              </Pressable>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#2D2D2D',
  },
  settingsButton: {
    padding: 8,
  },
  scrollContent: {
    padding: 20,
    gap: 20,
  },
  addCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 200,
  },
  childCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    minHeight: 200,
  },
  cardPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  addText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginTop: 10,
  },
  avatar: {
    fontSize: 60,
    marginBottom: 15,
  },
  childName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2D2D2D',
    marginBottom: 5,
  },
  ageGroup: {
    fontSize: 14,
    color: '#666',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2D2D2D',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D2D2D',
    marginBottom: 10,
    marginTop: 15,
  },
  input: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FFA85C',
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
  },
  dropdown: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownText: {
    fontSize: 16,
    color: '#2D2D2D',
  },
  dropdownPlaceholder: {
    fontSize: 16,
    color: '#999',
  },
  dropdownList: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    marginTop: 5,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  dropdownItem: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#2D2D2D',
  },
  avatarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 10,
  },
  avatarOption: {
    width: 70,
    height: 70,
    backgroundColor: '#F5F5F5',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'transparent',
  },
  avatarSelected: {
    borderColor: '#FFA85C',
    backgroundColor: '#FFF',
  },
  avatarEmoji: {
    fontSize: 36,
  },
  createButton: {
    backgroundColor: '#FF7A3D',
    borderRadius: 30,
    paddingVertical: 16,
    marginTop: 30,
    marginBottom: 20,
  },
  createButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
    textAlign: 'center',
  },
});
