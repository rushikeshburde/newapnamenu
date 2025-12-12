import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth } from '../lib/firebase';
import { onAuthStateChanged, User, signOut as firebaseSignOut, sendEmailVerification, signInWithPhoneNumber, ConfirmationResult, RecaptchaVerifier } from 'firebase/auth';

interface AuthContextType {
    currentUser: User | null;
    loading: boolean;
    signOut: () => Promise<void>;
    sendVerificationEmail: (user: User) => Promise<void>;
    signInWithPhone: (phoneNumber: string, appVerifier: any) => Promise<ConfirmationResult>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setCurrentUser(user);
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const signOut = () => {
        return firebaseSignOut(auth);
    };

    const sendVerificationEmail = async (user: User) => {
        await sendEmailVerification(user);
    };

    const signInWithPhone = async (phoneNumber: string, appVerifier: any) => {
        return signInWithPhoneNumber(auth, phoneNumber, appVerifier);
    };

    const value = {
        currentUser,
        loading,
        signOut,
        sendVerificationEmail,
        signInWithPhone
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
