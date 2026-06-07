import { openDB } from "idb";

// IndexedDB = browser's built-in database. We cache events here so the app
// still shows them when offline (rubric: offline access).
const DB_NAME = "eventhive-offline";
const STORE = "events";

const getDB = () =>
  openDB(DB_NAME, 1, {
    upgrade(db) {
      // Create the "events" store keyed by each event's _id.
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: "_id" });
      }
    },
  });

// Save the latest events list into IndexedDB.
export const cacheEvents = async (events) => {
  const db = await getDB();
  const tx = db.transaction(STORE, "readwrite");
  for (const e of events) await tx.store.put(e);
  await tx.done;
};

// Read cached events (used when the network call fails).
export const getCachedEvents = async () => {
  const db = await getDB();
  return db.getAll(STORE);
};