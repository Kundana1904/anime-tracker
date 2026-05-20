import React from "react";
import { View, Text, Dimensions, ScrollView } from "react-native";
import { useSelector } from "react-redux";
import { LineChart } from "react-native-chart-kit";

export default function AnalyticsScreen() {
  const watchlist = useSelector((state) => state.watchlist);
  const screenWidth = Dimensions.get("window").width;

  const allHistory = watchlist.flatMap((show) =>
    (show.history || []).map((entry) => ({
      title: show.title,
      timestamp: new Date(entry.timestamp),
      progress: entry.progress,
    }))
  );

  const sorted = allHistory.sort((a, b) => a.timestamp - b.timestamp);
  const labels = sorted.map((e) => e.timestamp.toLocaleDateString());
  const data = sorted.map((e) => e.progress);

  const totalEpisodes = watchlist.reduce((sum, s) => sum + (s.progress || 0), 0);
  const estimatedMinutes = totalEpisodes * 24; // assume 24 min per episode
  const hours = Math.floor(estimatedMinutes / 60);
  const minutes = estimatedMinutes % 60;

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>
        📊 Viewing History
      </Text>

      {data.length > 1 ? (
        <LineChart
          data={{
            labels: labels.slice(-5),
            datasets: [{ data: data.slice(-5) }],
          }}
          width={screenWidth - 40}
          height={220}
          chartConfig={{
            backgroundGradientFrom: "#fff",
            backgroundGradientTo: "#f0f0f0",
            color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
          }}
          bezier
          style={{ borderRadius: 10 }}
        />
      ) : (
        <Text>No watch history to display.</Text>
      )}

      <Text style={{ fontSize: 18, fontWeight: "bold", marginTop: 30 }}>
        🕒 Time Spent Watching
      </Text>
      <Text style={{ fontSize: 16 }}>Episodes Watched: {totalEpisodes}</Text>
      <Text style={{ fontSize: 16 }}>
        Approx. Time: {hours} hours {minutes} minutes
      </Text>
    </ScrollView>
  );
}
