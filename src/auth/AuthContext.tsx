import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from "firebase/auth";
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from "../lib/firebase";

type Rol = 'dueno' | 'empleado';

interface AuthState {
    user: User | null;
    rol: Rol | null;
    cargando: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
}

const Ctx = createContext<AuthState>(null!);
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [rol, setRol] = useState<Rol | null>(null);
    const [cargando, setCargando] = useState(true);

    useEffect(
        () =>
            onAuthStateChanged(auth, async (u) => {
                setUser(u);
                if (u) {
                    const snap = await getDoc(doc(db, 'usuarios', u.uid));
                    setRol(snap.exists() ? (snap.data().rol as Rol) : null);
                } else {
                    setRol(null);
                }
                setCargando(false);
            }),
        [],
    );

    const login = async(email: string, password: string ) => {
        await signInWithEmailAndPassword(auth, email, password);
    }
    const logout = () => signOut(auth);

    return (
        <Ctx.Provider value={{ user, rol, cargando, login, logout}}>
            {children}
        </Ctx.Provider>
    )
}