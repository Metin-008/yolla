import { createContext, ReactNode, useContext, useRef, useState } from 'react';

type Via = 'sms' | 'whatsapp';

type Auth = {
  signedIn: boolean;
  signIn: () => void;
  signOut: () => void;
  /** Çıxış keçidi gedir (üstdə örtük göstərilir). */
  leaving: boolean;
  /** Giriş zamanı daxil edilən yerli nömrə (ölkə kodu olmadan). */
  phone: string;
  setPhone: (p: string) => void;
  via: Via;
  setVia: (v: Via) => void;
};

const AuthCtx = createContext<Auth>({
  signedIn: false,
  signIn: () => {},
  signOut: () => {},
  leaving: false,
  phone: '',
  setPhone: () => {},
  via: 'whatsapp',
  setVia: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [signedIn, setSignedIn] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const busy = useRef(false);
  // çıxış: örtük solaraq gəlir, altda ekran dəyişir, sonra örtük solub qeydiyyat ekranını açır
  const signOut = () => {
    if (busy.current) return;
    busy.current = true;
    setLeaving(true);
    setTimeout(() => setSignedIn(false), 700);
    setTimeout(() => {
      setLeaving(false);
      busy.current = false;
    }, 2000);
  };
  const [phone, setPhone] = useState('702237500');
  const [via, setVia] = useState<Via>('whatsapp');
  return (
    <AuthCtx.Provider value={{ signedIn, signIn: () => setSignedIn(true), signOut, leaving, phone, setPhone, via, setVia }}>
      {children}
    </AuthCtx.Provider>
  );
}

export const useAuth = () => useContext(AuthCtx);
