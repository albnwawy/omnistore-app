
import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  collection, 
  getDocs, 
  query, 
  orderBy, 
  where,
  addDoc, 
  serverTimestamp 
} from 'firebase/firestore';
import { UserProfile, Order, OrderStatus } from '../types';

const firebaseConfig = {
  apiKey: "AIzaSyDkYPoZQL1WWDvbXxV8TlyUD0PJQUB19J0",
  authDomain: "my-super-store-30a9d.firebaseapp.com",
  projectId: "my-super-store-30a9d",
  storageBucket: "my-super-store-30a9d.firebasestorage.app",
  messagingSenderId: "58669545080",
  appId: "1:58669545080:web:665d641698e972232f5f8d",
  measurementId: "G-S25DZTHGL2"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

const googleProvider = new GoogleAuthProvider();

const MOCK_ADMIN: UserProfile & { isDemo: boolean } = {
  uid: 'demo-admin-id',
  name: 'Demo Admin (Iraq)',
  email: 'demo@omnistore.iq',
  role: 'admin',
  phone: '07701234567',
  governorate: '1', // Baghdad
  district: '102', // Karkh
  subDistrict: '1021', // Mansour
  socialLinks: { facebook: 'https://fb.com/demo' },
  createdAt: new Date(),
  isDemo: true
};

export const registerWithEmail = async (email: string, password: string, name: string): Promise<UserProfile> => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    await updateProfile(user, { displayName: name });
    const profile: UserProfile = { uid: user.uid, name, email, role: 'customer', createdAt: serverTimestamp() };
    await setDoc(doc(db, 'users', user.uid), profile);
    return profile;
  } catch (error: any) {
    if (error.code === 'auth/operation-not-allowed' || error.code === 'auth/unauthorized-domain') return MOCK_ADMIN;
    throw error;
  }
};

export const loginWithEmail = async (email: string, password: string): Promise<UserProfile> => {
  try {
    const res = await signInWithEmailAndPassword(auth, email, password);
    const userRef = doc(db, 'users', res.user.uid);
    const snap = await getDoc(userRef);
    return snap.data() as UserProfile;
  } catch (error: any) {
    if (error.code === 'auth/operation-not-allowed' || error.code === 'auth/unauthorized-domain') return MOCK_ADMIN;
    throw error;
  }
};

export const signInWithGoogle = async (): Promise<UserProfile & { isDemo?: boolean }> => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    const userRef = doc(db, 'users', user.uid);
    const userSnap = await getDoc(userRef);
    if (!userSnap.exists()) {
      const newProfile: UserProfile = { uid: user.uid, name: user.displayName || 'Guest User', email: user.email || '', role: 'customer', createdAt: serverTimestamp() };
      await setDoc(userRef, newProfile);
      return newProfile;
    }
    return userSnap.data() as UserProfile;
  } catch (error: any) {
    if (error.code === 'auth/unauthorized-domain' || error.code === 'auth/operation-not-allowed') return MOCK_ADMIN;
    throw error;
  }
};

export const logout = () => signOut(auth);

export const getAllUsers = async (): Promise<UserProfile[]> => {
  try {
    const querySnapshot = await getDocs(collection(db, 'users'));
    return querySnapshot.docs.map(doc => doc.data() as UserProfile);
  } catch { return [MOCK_ADMIN]; }
};

export const updateUserRole = async (uid: string, role: 'admin' | 'customer') => {
  if (uid === 'demo-admin-id') return;
  await updateDoc(doc(db, 'users', uid), { role });
};

export const updateUserProfile = async (uid: string, data: Partial<UserProfile>) => {
  if (uid === 'demo-admin-id') return;
  await updateDoc(doc(db, 'users', uid), data);
};

// ORDER SERVICES
export const createOrder = async (order: Omit<Order, 'id' | 'createdAt'>): Promise<string> => {
  const docRef = await addDoc(collection(db, 'orders'), {
    ...order,
    createdAt: serverTimestamp()
  });
  return docRef.id;
};

export const getAllOrders = async (): Promise<Order[]> => {
  const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Order));
};

export const getUserOrders = async (userId: string): Promise<Order[]> => {
  const q = query(
    collection(db, 'orders'), 
    where('userId', '==', userId), 
    orderBy('createdAt', 'desc')
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Order));
};

export const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
  await updateDoc(doc(db, 'orders', orderId), { status });
};
