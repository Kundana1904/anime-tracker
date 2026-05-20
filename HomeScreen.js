import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CommonActions } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { setEntireWatchlist } from './watchlistSlice';

export default function HomeScreen({ navigation }) {
  const [filter, setFilter] = useState('All');
  const dispatch = useDispatch();

  const animeList = useSelector((state) => state.watchlist);

  useEffect(() => {
    const loadWatchlist = async () => {
      try {
        const stored = await AsyncStorage.getItem('watchlist');
        if (stored) {
          dispatch(setEntireWatchlist(JSON.parse(stored)));
        }
      } catch (error) {
        console.error('Failed to load watchlist:', error);
      }
    };

    loadWatchlist();
  }, [dispatch]);

   const handleLogout = async () => {
  await AsyncStorage.removeItem('isLoggedIn');
  
};


  const getFilteredList = () => {
    switch (filter) {
      case 'Watched':
        return animeList.filter((a) => a.progress >= a.totalEpisodes);
      case 'Unwatched':
        return animeList.filter((a) => a.progress === 0);
      case 'In Progress':
        return animeList.filter(
          (a) => a.progress > 0 && a.progress < a.totalEpisodes
        );
      default:
        return animeList;
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Details', { show: item })}
    >
      <Image
        source={{ uri: item.image }}
        style={{ width: '100%', height: 150, borderRadius: 8 }}
      />
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardSubtitle}>
        Progress: {item.progress}/{item.totalEpisodes}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Anime Watchlist</Text>

      {/* Filter Buttons */}
      <View style={styles.filters}>
        {['All', 'Watched', 'Unwatched', 'In Progress'].map((status) => (
          <TouchableOpacity
            key={status}
            onPress={() => setFilter(status)}
            style={[
              styles.filterButton,
              filter === status && styles.activeFilter,
            ]}
          >
            <Text style={{ color: filter === status ? '#fff' : '#000' }}>
              {status}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={getFilteredList()}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 30 }}>
            No anime found in this category.
          </Text>
        }
      />
      <View style={{marginTop:10}}>
        <Button title="➕ Add Show" onPress={()=>navigation.navigate('AddShow')}/>
      </View>

      <View style={{ marginTop: 10 }}>
        <Button title="Analytics" onPress={() => navigation.navigate('Analytics')} />
      </View>

      <View style={{ marginTop: 10 }}>
        <Button title="Share Something" onPress={() => navigation.navigate('Share')} />
      </View>

      <View style={{ marginTop: 30 }}>
        <Button title="Logout" color="red" onPress={handleLogout} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  filters: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
    flexWrap: 'wrap',
  },
  filterButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#eee',
    marginHorizontal: 5,
    marginBottom: 10,
  },
  activeFilter: {
    backgroundColor: '#007bff',
  },
  card: {
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    overflow: 'hidden',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    padding: 10,
    textAlign: 'center',
  },
  cardSubtitle: {
    textAlign: 'center',
    marginBottom: 10,
    color: '#666',
  },
});
