import { createContext, ReactNode, useContext, useState } from 'react';

export type Card = { id: string; last4: string; brand: string };

export type TrustedContact = { id: string; first: string; last: string; country: string; phone: string; relation: string; lang: string };
export type SavedPlace = { id: string; kind: 'home' | 'work' | 'other'; name: string; icon: string; address: string };
export type Promo = { id: string; title: string; max: string; left: string; applied: boolean };
export type Pref = { email: boolean; push: boolean; sms: boolean };
export type PlaceDraft = { kind: 'home' | 'work' | 'other'; address: string; editId?: string };
export type Draft = { first: string; last: string; phone: string; relation: string; lang: string };
export const emptyDraft: Draft = { first: '', last: '', phone: '', relation: '', lang: 'Azərbaycanca' };

export type Profile = {
  firstName: string;
  lastName: string;
  country: string; // telefon ölkəsi (ISO kod)
  phone: string; // yalnız yerli hissə
  photo?: string;
  email: string;
  emailVerified: boolean;
  idVerified: boolean;
  idCountry: string; // kimliyin verildiyi ölkə
  payMethod: string; // 'wallet' | 'cash' | kart id
  cards: Card[];
  balance: number;
  pickupCode: boolean;
  nightOnly: boolean;
  trusted: TrustedContact[];
  places: SavedPlace[];
  prefs: Record<string, Pref>;
  calendarAccess: boolean;
  promos: Promo[];
};

type Ctx = {
  profile: Profile;
  update: (p: Partial<Profile>) => void;
  draftCountry: string;
  setDraftCountry: (c: string) => void;
  draft: Draft;
  placeDraft: PlaceDraft;
  setPlaceDraft: (d: Partial<PlaceDraft>) => void;
  setDraft: (d: Partial<Draft>) => void;
};

const initial: Profile = {
  firstName: 'Mətin',
  lastName: 'Səfərli',
  country: 'AZ',
  phone: '700000000',
  email: 'ornek@example.com',
  emailVerified: true,
  idVerified: false,
  idCountry: 'AZ',
  payMethod: 'wallet',
  cards: [],
  balance: 0,
  pickupCode: false,
  nightOnly: false,
  trusted: [],
  calendarAccess: false,
  promos: [{ id: 'p1', title: '5 səyahətdə 22% endirim', max: '₼1', left: '5 gün qalıb', applied: true }],
  prefs: {
    promo: { email: false, push: true, sms: true },
    products: { email: false, push: true, sms: true },
    travel: { email: false, push: true, sms: false },
    partner: { email: false, push: false, sms: false },
    tips: { email: false, push: true, sms: false },
    planned: { email: true, push: true, sms: true },
  },
  places: [{ id: 'home', kind: 'home', name: 'Ev', icon: 'home-outline', address: 'Nümunə küçəsi 16, mənzil 2' }],
};

export const initialProfile = initial;

const ProfileCtx = createContext<Ctx>({ profile: initial, update: () => {}, draftCountry: 'AZ', setDraftCountry: () => {}, draft: emptyDraft, setDraft: () => {}, placeDraft: { kind: 'other', address: '' }, setPlaceDraft: () => {} });

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState(initial);
  const [draftCountry, setDraftCountry] = useState(initial.country);
  const [placeDraft, setPlaceDraftState] = useState<PlaceDraft>({ kind: 'other', address: '' });
  const [draft, setDraftState] = useState<Draft>(emptyDraft);
  return (
    <ProfileCtx.Provider value={{ profile, update: (p) => setProfile((c) => ({ ...c, ...p })), draftCountry, setDraftCountry, placeDraft, setPlaceDraft: (d) => setPlaceDraftState((c) => ({ ...c, ...d })), draft, setDraft: (d) => setDraftState((c) => ({ ...c, ...(d.first === '__reset' ? emptyDraft : d) })) }}>
      {children}
    </ProfileCtx.Provider>
  );
}

export const useProfile = () => useContext(ProfileCtx);
