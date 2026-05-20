import { AppRegistry } from 'react-native';
import App from './App.js'; 
import { name as appName } from './app.json';
import { registerRootComponent } from 'expo';
import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import watchlistReducer from './watchlistSlice.js'; 
import commentsReducer from './commentsSlice.js';
import pollsreducer from './pollsSlice.js';

const rootReducer = combineReducers({
  watchlist: watchlistReducer,
  comments: commentsReducer,
  polls:pollsreducer,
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
registerRootComponent(App);