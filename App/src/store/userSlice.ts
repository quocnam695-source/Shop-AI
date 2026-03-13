import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Cấu trúc dữ liệu của 1 người dùng
interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // Lưu mật khẩu để so sánh lúc đăng nhập
  phone: string;
  avatar: string;
  address: string;
}

interface UserState {
  currentUser: User | null;
  usersList: User[]; // Đóng vai trò như Database lưu các user đã đăng ký
}

const initialState: UserState = {
  currentUser: null,
  usersList: [], 
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // Hành động Đăng ký
    register: (state, action: PayloadAction<User>) => {
      state.usersList.push(action.payload); // Lưu vào danh sách
      state.currentUser = action.payload;   // Tự động đăng nhập luôn
    },
    // Hành động Đăng nhập
    login: (state, action: PayloadAction<User>) => {
      state.currentUser = action.payload;
    },
    // Hành động Đăng xuất
    logout: (state) => {
      state.currentUser = null;
    },
    // Hành động Cập nhật hồ sơ
    updateProfile: (state, action: PayloadAction<Partial<User>>) => {
      if (state.currentUser) {
        state.currentUser = { ...state.currentUser, ...action.payload };
        // Cập nhật luôn thông tin vào "Database ảo"
        const index = state.usersList.findIndex(u => u.email === state.currentUser?.email);
        if (index !== -1) {
          state.usersList[index] = state.currentUser;
        }
      }
    }
  },
});

export const { register, login, logout, updateProfile } = userSlice.actions;
export default userSlice.reducer;