import React, { useState } from 'react';
import {
  View,
  Text,
  Button,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { updateProgress, updateNotes } from './watchlistSlice';
import { addComment, likeComment } from './commentsSlice';
import { vote } from './pollsSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function DetailsScreen({ route }) {
  const { show } = route.params;
  const dispatch = useDispatch();

  const watchlist = useSelector((state) => state.watchlist);
  const comments = useSelector((state) =>
    (state.comments || []).filter((c) => c.showId === show.id)
  );
  const pollResults = useSelector((state) =>
    (state.polls || []).filter((p) => p.showId === show.id)
  );

  const [note, setNote] = useState(show.notes || '');
  const [comment, setComment] = useState('');
  const [isSpoiler, setIsSpoiler] = useState(false);
  const [revealedIds, setRevealedIds] = useState([]);

  
  const saveWatchlistToStorage = async () => {
    try {
      await AsyncStorage.setItem('watchlist', JSON.stringify(watchlist));
    } catch (error) {
      console.error('Error saving watchlist:', error);
    }
  };

  const handleProgressUpdate = () => {
    dispatch(
      updateProgress({
        id: show.id,
        progress: Math.min(show.progress + 1, show.totalEpisodes),
      })
    );
    saveWatchlistToStorage();
  };

  const saveNote = () => {
    dispatch(updateNotes({ id: show.id, notes: note }));
    saveWatchlistToStorage();
  };

  const submitComment = () => {
    if (!comment.trim()) return;
    dispatch(addComment({ showId: show.id, text: comment, spoiler: isSpoiler }));
    setComment('');
    setIsSpoiler(false);
  };

  const toggleReveal = (id) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const scheduleReminder = () => {
    alert('Reminder set! (simulated)');
  };

  return (
    <ScrollView style={{ padding: 20 }}>
      
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 10 }}>
        {show.title}
      </Text>
      {show.image && (
        <Image
          source={{ uri: show.image }}
          style={{ width: '100%', height: 180, borderRadius: 8, marginBottom: 15 }}
          resizeMode="cover"
        />
      )}

      
      <Text>Episodes Watched: {show.progress}</Text>
      <Text>Total Episodes: {show.totalEpisodes}</Text>
      <Button title="Mark One More Episode Watched" onPress={handleProgressUpdate} />

      
      <Text style={{ marginTop: 20, fontWeight: 'bold' }}>Your Notes:</Text>
      <TextInput
        multiline
        placeholder="Write your thoughts..."
        value={note}
        onChangeText={setNote}
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          padding: 10,
          marginVertical: 10,
          borderRadius: 5,
          minHeight: 80,
        }}
      />
      <Button title="Save Note" onPress={saveNote} />

      
      <View style={{ marginVertical: 20 }}>
        <Button title="Set Episode Reminder (10s)" onPress={scheduleReminder} />
      </View>

      
      <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 20 }}>Comments</Text>
      {comments.map((c) => (
        <View
          key={c.id}
          style={{
            marginVertical: 8,
            padding: 10,
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 6,
          }}
        >
          {c.spoiler && !revealedIds.includes(c.id) ? (
            <TouchableOpacity onPress={() => toggleReveal(c.id)}>
              <Text style={{ fontStyle: 'italic', color: 'gray' }}>
                ⚠️ Spoiler – Tap to reveal
              </Text>
            </TouchableOpacity>
          ) : (
            <Text>{c.text}</Text>
          )}
          <TouchableOpacity
            onPress={() => dispatch(likeComment({ id: c.id }))}
            style={{ marginTop: 6 }}
          >
            <Text style={{ color: '#007bff' }}>
              👍 {c.likes} {c.likes === 1 ? 'Like' : 'Likes'}
            </Text>
          </TouchableOpacity>
        </View>
      ))}

      
      <TextInput
        placeholder="Add a comment..."
        value={comment}
        onChangeText={setComment}
        style={{
          borderColor: '#ccc',
          borderWidth: 1,
          padding: 8,
          marginVertical: 10,
          borderRadius: 5,
        }}
      />
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
        <Text style={{ marginRight: 10 }}>Mark as Spoiler:</Text>
        <Button
          title={isSpoiler ? 'Yes ✅' : 'No ❌'}
          onPress={() => setIsSpoiler(!isSpoiler)}
        />
      </View>
      <Button title="Submit Comment" onPress={submitComment} />

      
      <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 24 }}>Polls</Text>
      <Text style={{ marginTop: 10 }}>Best Episode:</Text>
      <Button
        title="Episode 1"
        onPress={() =>
          dispatch(vote({ showId: show.id, type: 'episode', value: 'Episode 1' }))
        }
      />
      <Button
        title="Episode 5"
        onPress={() =>
          dispatch(vote({ showId: show.id, type: 'episode', value: 'Episode 5' }))
        }
      />

      <Text style={{ marginTop: 10 }}>Favorite Character:</Text>
      <Button
        title="Naruto"
        onPress={() =>
          dispatch(vote({ showId: show.id, type: 'character', value: 'Naruto' }))
        }
      />
      <Button
        title="Sasuke"
        onPress={() =>
          dispatch(vote({ showId: show.id, type: 'character', value: 'Sasuke' }))
        }
      />

      <Text style={{ marginTop: 10 }}>Best Arc:</Text>
      <Button
        title="Pain Arc"
        onPress={() =>
          dispatch(vote({ showId: show.id, type: 'story', value: 'Pain Arc' }))
        }
      />
      <Button
        title="Chunin Exams"
        onPress={() =>
          dispatch(vote({ showId: show.id, type: 'story', value: 'Chunin Exams' }))
        }
      />

      
      {pollResults.length > 0 && (
        <View style={{ marginTop: 20 }}>
          <Text style={{ fontWeight: 'bold' }}>Poll Results:</Text>
          {pollResults.map((p, i) => (
            <Text key={i}>
              {p.type}: {p.value} — {p.votes} vote{p.votes !== 1 ? 's' : ''}
            </Text>
          ))}
        </View>
      )}
    </ScrollView>
  );
}
