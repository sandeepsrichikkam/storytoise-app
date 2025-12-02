import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import booksData from '@/data/books.json';

interface Book {
  id: string;
  title: string;
  cover: string;
  coverImage: string | null;
  pdfPath: string;
  ageGroup: string;
  description: string;
  color: string;
}

export default function BooksScreen() {
  const router = useRouter();
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    setBooks(booksData.books);
  }, []);

  const handleBookPress = (book: Book) => {
    // Get the PDF from assets folder
    // For local PDFs, we'll use the file path
    const pdfUrl = book.pdfPath;
    
    router.push({
      pathname: '/pdf-reader',
      params: {
        title: book.title,
        pdfPath: book.pdfPath,
      },
    });
  };

  return (
    <LinearGradient colors={['#FFA85C', '#FF9A4D']} style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={28} color="#2D2D2D" />
        </Pressable>
        <Text style={styles.title}>Story Library</Text>
        <Pressable style={styles.searchButton}>
          <Ionicons name="search" size={28} color="#2D2D2D" />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Featured Stories</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll} contentContainerStyle={styles.horizontalScrollContent}>
            {books.slice(0, 3).map((book) => (
              <Pressable
                key={book.id}
                style={({ pressed }) => [
                  styles.featuredCard,
                  !book.coverImage && { backgroundColor: book.color },
                  pressed && styles.cardPressed,
                ]}
                onPress={() => handleBookPress(book)}
              >
                {book.coverImage ? (
                  <Image source={{ uri: book.coverImage }} style={styles.coverImage} resizeMode="cover" />
                ) : (
                  <Text style={styles.featuredCover}>{book.cover}</Text>
                )}
                <View style={styles.featuredInfo}>
                  <Text style={styles.featuredTitle}>{book.title}</Text>
                  <Text style={styles.featuredAge}>{book.ageGroup}</Text>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>All Stories</Text>
          <View style={styles.grid}>
            {books.map((book) => (
              <Pressable
                key={book.id}
                style={({ pressed }) => [
                  styles.bookCard,
                  !book.coverImage && { backgroundColor: book.color },
                  pressed && styles.cardPressed,
                ]}
                onPress={() => handleBookPress(book)}
              >
                {book.coverImage ? (
                  <Image source={{ uri: book.coverImage }} style={styles.coverImageSmall} resizeMode="cover" />
                ) : (
                  <Text style={styles.bookCover}>{book.cover}</Text>
                )}
                <View style={styles.bookInfo}>
                  <Text style={styles.bookTitle}>{book.title}</Text>
                </View>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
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
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#2D2D2D',
  },
  searchButton: {
    padding: 8,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2D2D2D',
    marginBottom: 15,
    paddingHorizontal: 20,
  },
  horizontalScroll: {
    paddingLeft: 20,
  },
  horizontalScrollContent: {
    paddingRight: 20,
  },
  featuredCard: {
    width: 200,
    height: 280,
    borderRadius: 20,
    marginRight: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  coverImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  featuredInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 15,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  featuredCover: {
    fontSize: 80,
    textAlign: 'center',
    marginTop: 60,
  },
  featuredTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
    textAlign: 'center',
  },
  featuredAge: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginTop: 5,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 15,
  },
  bookCard: {
    width: '47%',
    height: 200,
    borderRadius: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  coverImageSmall: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  bookInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  cardPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  bookCover: {
    fontSize: 60,
    textAlign: 'center',
    marginTop: 40,
  },
  bookTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
    textAlign: 'center',
  },
});
