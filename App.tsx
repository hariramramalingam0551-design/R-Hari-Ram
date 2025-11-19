
import React, { useState, useEffect, useCallback } from 'react';
import WelcomePage from './components/WelcomePage';
import LoginPage from './components/LoginPage';
import ChatPage from './components/ChatPage';
import { UserDetails } from './types';

const USER_PROFILES_KEY = 'userProfiles';
const ACTIVE_USER_KEY = 'activeUserDetails';

export default function App() {
  const [page, setPage] = useState<'welcome' | 'login' | 'chat'>('welcome');
  const [userDetails, setUserDetails] = useState<UserDetails | null>(null);
  const [allProfiles, setAllProfiles] = useState<UserDetails[]>([]);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    try {
      // Load all saved profiles
      const savedProfiles = localStorage.getItem(USER_PROFILES_KEY);
      if (savedProfiles) {
        setAllProfiles(JSON.parse(savedProfiles));
      }
      
      // Check for an active user session
      const activeUser = localStorage.getItem(ACTIVE_USER_KEY);
      if (activeUser) {
        setUserDetails(JSON.parse(activeUser));
        setPage('chat');
      }
    } catch (err) {
      console.error("Failed to load user data from localStorage:", err);
      localStorage.clear(); // Clear corrupted data
    }
    document.documentElement.classList.add('dark');
  }, []);
  
  const handleProceedToLogin = useCallback(() => {
    setPage('login');
  }, []);

  const handleLoginSuccess = useCallback((details: UserDetails) => {
    try {
      setAllProfiles(prevProfiles => {
        const updatedProfiles = [...prevProfiles];
        const existingProfileIndex = updatedProfiles.findIndex(p => p.email === details.email);

        if (existingProfileIndex > -1) {
          updatedProfiles[existingProfileIndex] = details; // Update existing profile
        } else {
          updatedProfiles.push(details); // Add new profile
        }
        
        localStorage.setItem(USER_PROFILES_KEY, JSON.stringify(updatedProfiles));
        return updatedProfiles;
      });
      
      localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(details));
      setUserDetails(details);
      setPage('chat');
    } catch (error) {
      console.error("Failed to save user data:", error);
    }
  }, []);
  
  const handleAddProfile = (details: UserDetails) => {
    // This function is essentially the same as logging in with a new profile
    handleLoginSuccess(details);
  };

  const handleUpdateProfile = (updatedDetails: UserDetails, originalEmail: string) => {
    try {
      setAllProfiles(prevProfiles => {
          const updatedProfiles = prevProfiles.map(p => p.email === originalEmail ? updatedDetails : p);
          localStorage.setItem(USER_PROFILES_KEY, JSON.stringify(updatedProfiles));
          return updatedProfiles;
      });

      if (userDetails?.email === originalEmail) {
        setUserDetails(updatedDetails);
        localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(updatedDetails));
      }
    } catch (error) {
      console.error("Failed to update profile:", error);
    }
  };

  const handleLogout = useCallback(() => {
    try {
      localStorage.removeItem(ACTIVE_USER_KEY);
    } catch (error) {
       console.error("Failed to logout:", error);
    }
    setUserDetails(null);
    setPage('welcome');
  }, []);
  
  const handleDeleteProfile = useCallback((profileToDelete: UserDetails) => {
    try {
        // 1. Clean up potential leftover chat history for this email to be thorough
        const historyKey = `chatHistory_${profileToDelete.email}`;
        localStorage.removeItem(historyKey);

        // 2. Determine if we are deleting the currently active user
        const isDeletingActiveUser = userDetails?.email === profileToDelete.email;

        // 3. Update the profile list state and storage
        setAllProfiles(currentProfiles => {
            const remainingProfiles = currentProfiles.filter(p => p.email !== profileToDelete.email);
            localStorage.setItem(USER_PROFILES_KEY, JSON.stringify(remainingProfiles));
            return remainingProfiles;
        });
        
        // 4. If the active user was deleted, log them out
        // This is done outside the setAllProfiles callback to avoid side-effects during render
        if (isDeletingActiveUser) {
            handleLogout();
        }
    } catch (error) {
        console.error("Failed to delete profile:", error);
    }
  }, [userDetails, handleLogout]);
  
  const handleSwitchProfile = (profile: UserDetails) => {
    try {
      localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(profile));
      setUserDetails(profile);
      setPage('chat'); // Go back to chat screen with new user
    } catch (error) {
      console.error("Failed to switch profile:", error);
    }
  };

  const toggleTheme = useCallback(() => {
    setTheme(prev => {
      const newTheme = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', newTheme === 'dark');
      return newTheme;
    });
  }, []);

  const renderPage = () => {
    switch (page) {
      case 'welcome':
        return <WelcomePage onProceed={handleProceedToLogin} />;
      case 'login':
        return <LoginPage onLogin={handleLoginSuccess} />;
      case 'chat':
        if (userDetails) {
          return <ChatPage 
            userDetails={userDetails}
            allProfiles={allProfiles}
            theme={theme} 
            toggleTheme={toggleTheme}
            onLogout={handleLogout}
            onSwitchProfile={handleSwitchProfile}
            onUpdateProfile={handleUpdateProfile}
            onDeleteProfile={handleDeleteProfile}
            onAddProfile={handleAddProfile}
          />;
        }
        setPage('login');
        return null;
      default:
        return <WelcomePage onProceed={handleProceedToLogin} />;
    }
  };

  return (
    <div className={`min-h-screen font-sans ${theme === 'dark' ? 'bg-gray-950' : 'bg-gray-100'} text-white`}>
      {renderPage()}
    </div>
  );
}
