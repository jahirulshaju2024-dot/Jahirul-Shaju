import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../lib/firebase';
import { doc, getDoc } from 'firebase/firestore';

export const ProfileView: React.FC = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      if (user) {
        try {
          const docRef = doc(db, 'users', user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setProfile(docSnap.data());
          }
        } catch (error) {
          console.error("Error fetching profile:", error);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchProfile();
  }, [user]);

  if (loading) {
    return (
      <div className="flex flex-col h-full items-center justify-center p-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col p-6 max-w-2xl mx-auto w-full">
      <h2 className="text-2xl font-bold mb-6">My Profile</h2>
      
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm mb-6">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <img 
            src={user?.photoURL || 'https://via.placeholder.com/150'} 
            alt="Avatar" 
            className="w-24 h-24 rounded-full border-4 border-purple-100 dark:border-purple-900/30"
          />
          <div className="text-center sm:text-left">
            <h3 className="text-xl font-bold">{user?.displayName || 'User'}</h3>
            <p className="text-slate-500">{user?.email}</p>
            <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400 text-xs font-medium rounded-full">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
              Online
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Firestore Data</h3>
        {profile ? (
          <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl overflow-auto text-sm font-mono text-slate-600 dark:text-slate-400">
            <pre>{JSON.stringify(profile, null, 2)}</pre>
          </div>
        ) : (
          <p className="text-slate-500 text-sm">No additional profile data found in Firestore.</p>
        )}
      </div>
    </div>
  );
};
