import { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { WebView } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';

export default function PdfReaderScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [error, setError] = useState(false);

  const bookTitle = params.title as string;
  const pdfUrl = params.pdfPath as string;

  // Use Mozilla PDF.js viewer for better PDF rendering
  const pdfViewerUrl = `https://mozilla.github.io/pdf.js/web/viewer.html?file=${encodeURIComponent(pdfUrl)}`;

  // JavaScript to hide entire toolbar and adjust viewer
  const injectedJavaScript = `
    (function() {
      const customizeViewer = () => {
        const toolbar = document.getElementById('toolbarContainer');
        const secondaryToolbar = document.getElementById('secondaryToolbarButtonContainer');
        const sidebar = document.getElementById('sidebarContainer');
        const viewerContainer = document.getElementById('viewerContainer');
        const outerContainer = document.getElementById('outerContainer');
        
        // Hide entire toolbar and sidebar
        if (toolbar) toolbar.style.display = 'none';
        if (secondaryToolbar) secondaryToolbar.style.display = 'none';
        if (sidebar) sidebar.style.display = 'none';
        
        // Adjust viewer to fill space
        if (viewerContainer) {
          viewerContainer.style.top = '0';
        }
        if (outerContainer) {
          outerContainer.style.top = '0';
        }
        
        // Add CSS to hide any floating buttons
        const style = document.createElement('style');
        style.textContent = \`
          #toolbarContainer { display: none !important; }
          #secondaryToolbarButtonContainer { display: none !important; }
          #sidebarContainer { display: none !important; }
          #viewerContainer { top: 0 !important; }
          #outerContainer { top: 0 !important; }
          .page { margin-bottom: 10px !important; }
        \`;
        document.head.appendChild(style);
      };
      
      // Run after page loads
      if (document.readyState === 'complete') {
        customizeViewer();
      } else {
        window.addEventListener('load', customizeViewer);
      }
      
      // Also run after delays to catch dynamic content
      setTimeout(customizeViewer, 1000);
      setTimeout(customizeViewer, 2000);
    })();
    true;
  `;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#2D2D2D" />
        </Pressable>
        <Text style={styles.title} numberOfLines={1}>
          {bookTitle}
        </Text>
        <View style={styles.placeholder} />
      </View>

      {/* PDF Viewer */}
      <WebView
        source={{ uri: pdfViewerUrl }}
        style={styles.webview}
        onError={() => setError(true)}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        scalesPageToFit={true}
        allowsFullscreenVideo={true}
        originWhitelist={['*']}
        mixedContentMode="always"
        injectedJavaScript={injectedJavaScript}
        renderLoading={() => (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#FF7A3D" />
            <Text style={styles.loadingText}>Loading PDF...</Text>
          </View>
        )}
      />

      {error && (
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={48} color="#FF7A3D" />
          <Text style={styles.errorText}>Unable to load PDF</Text>
          <Text style={styles.errorSubtext}>
            Please check your internet connection or try a different PDF
          </Text>
          <Pressable style={styles.retryButton} onPress={() => setError(false)}>
            <Text style={styles.retryText}>Retry</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 12,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    padding: 8,
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: '#2D2D2D',
    textAlign: 'center',
    marginHorizontal: 8,
  },
  placeholder: {
    width: 40,
  },
  webview: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D2D2D',
    marginTop: 15,
  },
  errorSubtext: {
    fontSize: 14,
    color: '#666',
    marginTop: 10,
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 20,
    paddingHorizontal: 30,
    paddingVertical: 12,
    backgroundColor: '#FF7A3D',
    borderRadius: 25,
  },
  retryText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
