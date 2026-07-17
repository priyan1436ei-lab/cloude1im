// Auth utility wrappers for Firebase Authentication and simulated local authentication fallback

import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { auth, isMockConfig } from './config';
import { getDB, saveDB } from '../database/mockData';

// Simulated login
export const mockLogin = async (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const db = getDB();
      const user = db.users.find(u => u.email === email && u.password === password);
      if (user) {
        // Exclude password from returned user object
        const { password: _, ...userWithoutPassword } = user;
        localStorage.setItem('hms_current_user', JSON.stringify(userWithoutPassword));
        resolve(userWithoutPassword);
      } else {
        reject(new Error("Invalid email or password."));
      }
    }, 500);
  });
};

// Simulated registration
export const mockRegister = async (email, password, displayName, role, additionalDetails = {}) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const db = getDB();
      const userExists = db.users.some(u => u.email === email);
      if (userExists) {
        reject(new Error("Email already in use."));
        return;
      }

      const newUid = `user-${Date.now()}`;
      const newUser = {
        uid: newUid,
        email,
        displayName,
        role,
        password // only in simulation
      };

      db.users.push(newUser);
      saveDB('users', db.users);

      // Create role-specific record
      if (role === 'patient') {
        const newPatient = {
          id: `pat-${Date.now()}`,
          userId: newUid,
          name: displayName,
          email,
          phone: additionalDetails.phone || '',
          dob: additionalDetails.dob || '',
          gender: additionalDetails.gender || '',
          bloodGroup: additionalDetails.bloodGroup || '',
          address: additionalDetails.address || '',
          emergencyContact: additionalDetails.emergencyContact || ''
        };
        db.patients.push(newPatient);
        saveDB('patients', db.patients);
      } else if (role === 'doctor') {
        const newDoctor = {
          id: `doc-${Date.now()}`,
          userId: newUid,
          name: displayName,
          email,
          specialization: additionalDetails.specialization || 'General',
          departmentId: additionalDetails.departmentId || 'dept-5',
          phone: additionalDetails.phone || '',
          availability: true,
          schedule: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
        };
        db.doctors.push(newDoctor);
        saveDB('doctors', db.doctors);
      } else {
        const newStaff = {
          id: `staff-${Date.now()}`,
          userId: newUid,
          name: displayName,
          email,
          role,
          phone: additionalDetails.phone || '',
          status: 'Active'
        };
        db.staff.push(newStaff);
        saveDB('staff', db.staff);
      }

      const { password: _, ...userWithoutPassword } = newUser;
      localStorage.setItem('hms_current_user', JSON.stringify(userWithoutPassword));
      resolve(userWithoutPassword);
    }, 500);
  });
};

// Simulated logout
export const mockLogout = async () => {
  return new Promise((resolve) => {
    localStorage.removeItem('hms_current_user');
    resolve();
  });
};

// Unified exports
export const loginUser = async (email, password) => {
  if (isMockConfig) {
    return mockLogin(email, password);
  }
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return credential.user;
};

export const registerUser = async (email, password, displayName, role, additionalDetails) => {
  if (isMockConfig) {
    return mockRegister(email, password, displayName, role, additionalDetails);
  }
  
  // Production Firebase flow
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(credential.user, { displayName });
  // In a full production implementation, you would write the role meta-data
  // to a Firestore user document or use Custom Claims via Cloud Functions.
  return credential.user;
};

export const logoutUser = async () => {
  if (isMockConfig) {
    return mockLogout();
  }
  return signOut(auth);
};

export const subscribeToAuthChanges = (callback) => {
  if (isMockConfig) {
    // Check local storage immediately
    const stored = localStorage.getItem('hms_current_user');
    const userObj = stored ? JSON.parse(stored) : null;
    callback(userObj);
    
    // Return a dummy unsubscribe function
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
};
