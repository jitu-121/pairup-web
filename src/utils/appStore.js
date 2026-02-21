import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import feedReducer from "./feedSlice";
import connectionReducer from "./conectionSlice";
import requestReducer from "./requestSlice";

// ---------- LOAD FROM LOCAL STORAGE ----------
const loadUser = () => {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
};

const loadFeed = () => {
  try {
    const raw = localStorage.getItem("feed");
    // default to null so we know we haven't fetched yet
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
};

const loadConnections = () => {
  try {
    const raw = localStorage.getItem("connections");
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

const loadRequests = () => {
  try {
    const raw = localStorage.getItem("requests");
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

// ---------- PRELOADED STATE ----------
const preloadedState = {
  user: loadUser(),
  feed: loadFeed(),
  connections: loadConnections(),
  requests: loadRequests(),
};

// ---------- STORE ----------
const appStore = configureStore({
  reducer: {
    user: userReducer,
    feed: feedReducer,
    connections: connectionReducer,
    requests: requestReducer,
  },
  preloadedState,
});

// ---------- SAVE TO LOCAL STORAGE ----------
appStore.subscribe(() => {
  try {
    const state = appStore.getState();

    if (state.user) {
      localStorage.setItem("user", JSON.stringify(state.user));
    } else {
      localStorage.removeItem("user");
    }

    localStorage.setItem("feed", JSON.stringify(state.feed));
    localStorage.setItem("connections", JSON.stringify(state.connections));
    localStorage.setItem("requests", JSON.stringify(state.requests));

  } catch (e) {}
});

export default appStore;