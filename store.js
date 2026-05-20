import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

import watchlistReducer from './watchlistSlice';
import commentsReducer from './commentsSlice';
import pollsReducer from './pollsSlice';

const rootReducer = combineReducers({
  watchlist: watchlistReducer,
  comments: commentsReducer,
  polls: pollsReducer,
});

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});

export const persistor = persistStore(store);


