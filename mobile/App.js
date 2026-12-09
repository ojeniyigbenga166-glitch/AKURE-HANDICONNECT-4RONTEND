import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ActivityIndicator,
  BackHandler,
  Platform,
  ScrollView,
} from 'react-native';
import { WebView } from 'react-native-webview';

// Local network address for HandiConnect Next.js server
const DEFAULT_URL = 'http://192.168.1.163:3000';

const PRESET_ROUTES = [
  { label: '🛡️ KYC & Verify', url: `${DEFAULT_URL}/artisan/kyc` },
  { label: '💰 Wallet & Payouts', url: `${DEFAULT_URL}/artisan/wallet` },
  { label: '📋 My Quotes', url: `${DEFAULT_URL}/artisan/quotes` },
  { label: '💼 Artisan Dashboard', url: `${DEFAULT_URL}/artisan/dashboard` },
  { label: '🔧 Artisan Detail', url: `${DEFAULT_URL}/artisan-detail` },
  { label: '🔍 Browse Services', url: `${DEFAULT_URL}/services` },
  { label: '📱 All Screens (Home)', url: `${DEFAULT_URL}/` },
];

export default function App() {
  const webViewRef = useRef(null);
  const [currentUrl, setCurrentUrl] = useState(DEFAULT_URL);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [canGoBack, setCanGoBack] = useState(false);
  const [showNavPills, setShowNavPills] = useState(true);

  // Handle Android hardware back button
  useEffect(() => {
    if (Platform.OS === 'android') {
      const onBackPress = () => {
        if (canGoBack && webViewRef.current) {
          webViewRef.current.goBack();
          return true;
        }
        return false;
      };
      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress
      );
      return () => subscription.remove();
    }
  }, [canGoBack]);

  const handleNavigate = (url) => {
    setCurrentUrl(url);
    setHasError(false);
    if (webViewRef.current) {
      webViewRef.current.injectJavaScript(`window.location.href = '${url}'; true;`);
    }
  };

  const handleReload = () => {
    setHasError(false);
    if (webViewRef.current) {
      webViewRef.current.reload();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#06203D" />

      {/* Top Mobile Bar with Quick Route Switcher */}
      <View style={styles.topBar}>
        <View style={styles.brandRow}>
          <View style={styles.brandBadge}>
            <Text style={styles.brandTitle}>
              Handi<Text style={styles.brandAccent}>Connect</Text>
            </Text>
            <View style={styles.liveDot} />
            <Text style={styles.expoLabel}>Expo Go</Text>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <TouchableOpacity
              onPress={handleReload}
              style={styles.toggleButton}
              activeOpacity={0.7}
            >
              <Text style={styles.toggleButtonText}>🔄 Reload</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setShowNavPills(!showNavPills)}
              style={[styles.toggleButton, { backgroundColor: '#EA580C' }]}
              activeOpacity={0.7}
            >
              <Text style={[styles.toggleButtonText, { color: '#FFFFFF' }]}>
                {showNavPills ? '▲ Hide' : '▼ Screens'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {showNavPills && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.pillsScroll}
          >
            {PRESET_ROUTES.map((route, idx) => {
              const isSelected = currentUrl === route.url;
              return (
                <TouchableOpacity
                  key={idx}
                  onPress={() => handleNavigate(route.url)}
                  style={[styles.pill, isSelected && styles.pillActive]}
                  activeOpacity={0.75}
                >
                  <Text
                    style={[
                      styles.pillText,
                      isSelected && styles.pillTextActive,
                    ]}
                  >
                    {route.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        )}
      </View>

      {/* Progress Loading Bar */}
      {isLoading && !hasError && (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="small" color="#EA580C" />
          <Text style={styles.loadingText}>Loading Akure HandiConnect...</Text>
        </View>
      )}

      {/* Error Fallback Screen */}
      {hasError ? (
        <View style={styles.errorContainer}>
          <View style={styles.errorIconCircle}>
            <Text style={styles.errorIcon}>⚠️</Text>
          </View>
          <Text style={styles.errorTitle}>Cannot Connect to Server</Text>
          <Text style={styles.errorSubtitle}>
            Could not reach: {currentUrl}
          </Text>
          <Text style={styles.errorDesc}>
            Make sure your phone and computer are on the same Wi-Fi network and
            the Next.js dev server is running.
          </Text>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={handleReload}
            activeOpacity={0.8}
          >
            <Text style={styles.retryButtonText}>🔄 Retry Connection</Text>
          </TouchableOpacity>
        </View>
      ) : (
        /* Native WebView */
        <WebView
          ref={webViewRef}
          source={{ uri: currentUrl }}
          style={styles.webView}
          originWhitelist={['*']}
          mixedContentMode="always"
          allowFileAccess={true}
          domStorageEnabled={true}
          javaScriptEnabled={true}
          sharedCookiesEnabled={true}
          thirdPartyCookiesEnabled={true}
          allowsBackForwardNavigationGestures={true}
          pullToRefreshEnabled={true}
          onLoadStart={() => setIsLoading(true)}
          onLoadEnd={() => setIsLoading(false)}
          onError={(syntheticEvent) => {
            const { nativeEvent } = syntheticEvent;
            setHasError(true);
            setErrorMessage(nativeEvent.description || 'Connection failed');
            setIsLoading(false);
          }}
          onNavigationStateChange={(navState) => {
            setCanGoBack(navState.canGoBack);
          }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#06203D',
  },
  topBar: {
    backgroundColor: '#06203D',
    borderBottomWidth: 1,
    borderBottomColor: '#1E2E48',
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  brandBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  brandTitle: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 15,
    letterSpacing: -0.3,
  },
  brandAccent: {
    color: '#FF8617',
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
  },
  expoLabel: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    color: '#E2E8F0',
    fontSize: 10,
    fontWeight: '700',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  toggleButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  toggleButtonText: {
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: '600',
  },
  pillsScroll: {
    paddingVertical: 4,
    gap: 6,
  },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    marginRight: 6,
  },
  pillActive: {
    backgroundColor: '#EA580C',
    borderColor: '#EA580C',
  },
  pillText: {
    color: '#CBD5E1',
    fontSize: 11,
    fontWeight: '700',
  },
  pillTextActive: {
    color: '#FFFFFF',
  },
  loaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 6,
    backgroundColor: '#0A192F',
  },
  loadingText: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '600',
  },
  webView: {
    flex: 1,
    backgroundColor: '#F7F8FC',
  },
  errorContainer: {
    flex: 1,
    backgroundColor: '#0A192F',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  errorIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(234, 88, 12, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  errorIcon: {
    fontSize: 28,
  },
  errorTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 8,
    textAlign: 'center',
  },
  errorSubtitle: {
    color: '#EA580C',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  errorDesc: {
    color: '#94A3B8',
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    marginBottom: 20,
    maxWidth: 280,
  },
  retryButton: {
    backgroundColor: '#EA580C',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13,
  },
});
