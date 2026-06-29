import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  async function fetchProducts() {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        'https://fakestoreapi.com/products'
      );

      if (!response.ok) {
        throw new Error('Gagal mengambil data');
      }

      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError('Gagal memuat produk. Periksa koneksi internetmu.');
    } finally {
      setLoading(false);
    }
  }

  async function onRefresh() {
    setRefreshing(true);
    await fetchProducts();
    setRefreshing(false);
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>🛒 ShopCatalog</Text>

      {loading && (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#00b894" />
          <Text style={styles.infoText}>Memuat produk...</Text>
        </View>
      )}

      {!loading && error && (
        <View style={styles.center}>
          <Text style={styles.errorText}>😢 {error}</Text>

          <TouchableOpacity
            style={styles.retryBtn}
            onPress={fetchProducts}
          >
            <Text style={styles.retryText}>🔄 Coba Lagi</Text>
          </TouchableOpacity>
        </View>
      )}

      {!loading && !error && (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ padding: 12 }}
          refreshing={refreshing}
          onRefresh={onRefresh}
          ListHeaderComponent={
            <Text style={styles.listHeader}>
              {products.length} Produk Tersedia
            </Text>
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image
                source={{ uri: item.image }}
                style={styles.cardImage}
                resizeMode="contain"
              />

              <View style={styles.cardInfo}>
                <Text
                  style={styles.cardTitle}
                  numberOfLines={2}
                >
                  {item.title}
                </Text>

                <Text style={styles.cardPrice}>
                  ${item.price}
                </Text>

                <Text style={styles.cardRating}>
                  ⭐ {item.rating?.rate ?? 0} (
                  {item.rating?.count ?? 0})
                </Text>
              </View>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 40,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#0a2e0a',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  infoText: {
    fontSize: 15,
    color: '#555',
    marginTop: 12,
    textAlign: 'center',
  },

  errorText: {
    fontSize: 16,
    color: '#e74c3c',
    textAlign: 'center',
    marginBottom: 16,
  },

  retryBtn: {
    backgroundColor: '#00b894',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 8,
  },

  retryText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },

  listHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0a2e0a',
    marginBottom: 12,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  cardImage: {
    width: 80,
    height: 80,
    marginRight: 12,
  },

  cardInfo: {
    flex: 1,
    justifyContent: 'center',
  },

  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0a2e0a',
  },

  cardPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00b894',
    marginTop: 6,
  },

  cardRating: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
});