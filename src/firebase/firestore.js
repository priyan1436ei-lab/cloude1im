// Firestore data CRUD wrappers with built-in fallbacks to Local Storage mock data engine

import { 
  collection, 
  addDoc, 
  getDocs, 
  updateDoc, 
  doc, 
  query, 
  where,
  deleteDoc
} from 'firebase/firestore';
import { db, isMockConfig } from './config';
import { getDB, saveDB } from '../database/mockData';

// Helper to simulate CRUD in Mock Database
export const mockFirestore = {
  getCollection: async (collectionName) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const fullDb = getDB();
        resolve(fullDb[collectionName] || []);
      }, 300);
    });
  },

  addDocument: async (collectionName, data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const fullDb = getDB();
        const records = fullDb[collectionName] || [];
        const newId = `${collectionName.slice(0, 4)}-${Date.now()}`;
        const newRecord = { id: newId, ...data };
        records.push(newRecord);
        fullDb[collectionName] = records;
        saveDB(collectionName, records);
        resolve(newRecord);
      }, 300);
    });
  },

  updateDocument: async (collectionName, documentId, updatedFields) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const fullDb = getDB();
        const records = fullDb[collectionName] || [];
        const index = records.findIndex(r => r.id === documentId);
        if (index !== -1) {
          records[index] = { ...records[index], ...updatedFields };
          fullDb[collectionName] = records;
          saveDB(collectionName, records);
          resolve(records[index]);
        } else {
          reject(new Error(`Document not found in ${collectionName} with ID ${documentId}`));
        }
      }, 300);
    });
  },

  deleteDocument: async (collectionName, documentId) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const fullDb = getDB();
        const records = fullDb[collectionName] || [];
        const index = records.findIndex(r => r.id === documentId);
        if (index !== -1) {
          records.splice(index, 1);
          fullDb[collectionName] = records;
          saveDB(collectionName, records);
          resolve(true);
        } else {
          reject(new Error(`Document not found in ${collectionName} with ID ${documentId}`));
        }
      }, 300);
    });
  },

  queryCollection: async (collectionName, field, value) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const fullDb = getDB();
        const records = fullDb[collectionName] || [];
        const filtered = records.filter(r => r[field] === value);
        resolve(filtered);
      }, 300);
    });
  }
};

// Main Unified Exports
export const getCollectionData = async (collectionName) => {
  if (isMockConfig) {
    return mockFirestore.getCollection(collectionName);
  }
  
  const colRef = collection(db, collectionName);
  const snapshot = await getDocs(colRef);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const addDocument = async (collectionName, data) => {
  if (isMockConfig) {
    return mockFirestore.addDocument(collectionName, data);
  }
  
  const colRef = collection(db, collectionName);
  const docRef = await addDoc(colRef, data);
  return { id: docRef.id, ...data };
};

export const updateDocument = async (collectionName, documentId, updatedFields) => {
  if (isMockConfig) {
    return mockFirestore.updateDocument(collectionName, documentId, updatedFields);
  }
  
  const docRef = doc(db, collectionName, documentId);
  await updateDoc(docRef, updatedFields);
  return { id: documentId, ...updatedFields };
};

export const deleteDocument = async (collectionName, documentId) => {
  if (isMockConfig) {
    return mockFirestore.deleteDocument(collectionName, documentId);
  }
  
  const docRef = doc(db, collectionName, documentId);
  await deleteDoc(docRef);
  return true;
};

export const queryCollection = async (collectionName, field, value) => {
  if (isMockConfig) {
    return mockFirestore.queryCollection(collectionName, field, value);
  }
  
  const colRef = collection(db, collectionName);
  const q = query(colRef, where(field, '==', value));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};
