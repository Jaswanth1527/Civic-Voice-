import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type UserRole = 'CITIZEN' | 'FIELD_WORKER' | 'DEPARTMENT_OFFICER' | 'CITY_ADMIN' | 'SUPER_ADMIN';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  firstName: string;
  lastName: string;
}

interface AuthState {
  user: User | null;
  activeRole: UserRole | null; // For simulating active portal role switcher
  accessToken: string | null;
  language: 'en' | 'ta';
  offlineMode: boolean;
}

const initialState: AuthState = {
  user: null,
  activeRole: null,
  accessToken: null,
  language: 'en',
  offlineMode: false
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: User; accessToken: string }>
    ) => {
      state.user = action.payload.user;
      state.activeRole = action.payload.user.role;
      state.accessToken = action.payload.accessToken;
      state.offlineMode = false;
    },
    setSimulatedRole: (state, action: PayloadAction<UserRole>) => {
      state.activeRole = action.payload;
    },
    setLanguage: (state, action: PayloadAction<'en' | 'ta'>) => {
      state.language = action.payload;
    },
    toggleOfflineMode: (state) => {
      state.offlineMode = !state.offlineMode;
    },
    logout: (state) => {
      state.user = null;
      state.activeRole = null;
      state.accessToken = null;
    }
  }
});

export const { setCredentials, setSimulatedRole, setLanguage, toggleOfflineMode, logout } = authSlice.actions;
export default authSlice.reducer;
