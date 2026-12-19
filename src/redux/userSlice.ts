import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export type User = {
  name: string;
  email: string;
  phone: string;
  password: string;
  gender: string;
  profileImage?: string | null;
};

type UserState = {
  user: User | null;
  registeredUser: User | null;
};

const initialState: UserState = {
  user: null,
  registeredUser: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    registerUser: (state, action: PayloadAction<User>) => {
      state.registeredUser = action.payload;
      state.user = action.payload;
    },

    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
    },

    updateUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.registeredUser = action.payload;
    },

    logout: state => {
      state.user = null;
    },
  },
});

export const {registerUser, setUser, updateUser, logout} = userSlice.actions;
export default userSlice.reducer;

