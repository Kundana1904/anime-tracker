import React from 'react';
import { View, Text, Share, Button } from 'react-native';
import { useSelector } from 'react-redux';

export default function ShareScreen() {
  const watchlist = useSelector((state) => state.watchlist);

  const shareWatchlist = async () => {
    try {
      const text = watchlist
        .map((item) => `• ${item.title} (${item.progress}/${item.totalEpisodes})`)
        .join('\n');
      await Share.share({
        message: `📺 My Anime Watchlist:\n${text}`,
      });
    } catch (error) {
      alert('Failed to share: ' + error.message);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10 }}>
        📤 Share Your Watchlist
      </Text>
      <Button title="Share Now" onPress={shareWatchlist} />
    </View>
  );
}
