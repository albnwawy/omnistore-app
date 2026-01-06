
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js';
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js';
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  deleteDoc,
  collection, 
  query, 
  where, 
  getDocs,
  addDoc,
  arrayUnion,
  arrayRemove,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js';
import { UserProfile, Order, Product, BlogPost } from '../types';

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

// --- WISHLIST MANAGEMENT ---
export const toggleWishlistItem = async (uid: string, productId: string, isAdded: boolean) => {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, {
    wishlist: isAdded ? arrayRemove(productId) : arrayUnion(productId)
  });
};

// --- AUTH & PROFILE ---
export const loginWithEmail = async (email: string, password: string): Promise<UserProfile> => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return await getUserData(userCredential.user.uid) as UserProfile;
};

export const logoutUser = () => signOut(auth);

export const signInWithGoogle = async (): Promise<UserProfile> => {
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);
  const user = result.user;
  const userData = await getUserData(user.uid);
  if (userData) return userData;
  const profile: UserProfile = {
    uid: user.uid,
    name: user.displayName || 'User',
    email: user.email || '',
    role: 'customer',
    wishlist: [],
    createdAt: serverTimestamp()
  };
  await setDoc(doc(db, 'users', user.uid), profile);
  return profile;
};

export const registerWithEmail = async (email: string, password: string, name: string): Promise<UserProfile> => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const profile: UserProfile = {
    uid: userCredential.user.uid,
    name,
    email,
    role: 'customer',
    wishlist: [],
    createdAt: serverTimestamp()
  };
  await setDoc(doc(db, 'users', userCredential.user.uid), profile);
  return profile;
};

export const getUserData = async (uid: string): Promise<UserProfile | null> => {
  const userDoc = await getDoc(doc(db, 'users', uid));
  if (userDoc.exists()) {
    const data = userDoc.data();
    return { ...data, wishlist: data.wishlist || [] } as UserProfile;
  }
  return null;
};

export const updateUserProfile = async (uid: string, data: Partial<UserProfile>) => {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, data);
};

// --- ADMIN & SYSTEM ---
export const getAllUsers = async (): Promise<UserProfile[]> => {
  const q = query(collection(db, 'users'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => doc.data() as UserProfile);
};

export const getAllOrders = async (): Promise<Order[]> => {
  const q = query(collection(db, 'orders'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order));
};

export const createOrder = async (orderData: any) => {
  const ordersRef = collection(db, 'orders');
  const docRef = await addDoc(ordersRef, {
    ...orderData,
    createdAt: serverTimestamp()
  });
  return docRef.id;
};

export const getUserOrders = async (userId: string): Promise<Order[]> => {
  const q = query(collection(db, 'orders'), where('userId', '==', userId));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order));
};

export const cancelOrder = async (orderId: string, reason: string) => {
  const orderRef = doc(db, 'orders', orderId);
  await updateDoc(orderRef, {
    status: 'cancelled',
    cancellationReason: reason
  });
};

export const addProduct = async (product: Partial<Product>) => {
  const docRef = await addDoc(collection(db, 'products'), {
    ...product,
    createdAt: serverTimestamp()
  });
  return docRef.id;
};

export const getBlogPosts = async (): Promise<BlogPost[]> => {
  const q = query(collection(db, 'blog'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as BlogPost));
};

export const saveBlogPost = async (post: BlogPost) => {
  await setDoc(doc(db, 'blog', post.id), post);
};

export const deleteBlogPost = async (id: string) => {
  await deleteDoc(doc(db, 'blog', id));
};

export const getNotifications = () => {
  return JSON.parse(localStorage.getItem('omni_notifications') || '[]');
};
