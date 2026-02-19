// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

export const API_ENDPOINTS = {
  OAUTH_CALLBACK: `${API_BASE_URL}/oauth2callback`,
  LOGIN: `${API_BASE_URL}/api/auth/v1/login`,
  SIGNUP: `${API_BASE_URL}/api/auth/v1/signup`,

  GET_USER_SETTINGS: (userId) =>
    `${API_BASE_URL}/api/user/v1/getUserSettings/${userId}`,

  UPDATE_USER_SETTINGS: `${API_BASE_URL}/api/user/v1/updateUserSettings`,

  GET_USER_BY_ID: (userId) =>
    `${API_BASE_URL}/api/user/v1/getUserById/${userId}`,

  // ✅ FIXED — FUNCTION BANAYA
  GET_NEARBY_USERS: (userId, page = 1) =>
    `${API_BASE_URL}/api/user/v1/getRandomUsersOnly/${userId}?page=${page}`,

  GET_SEXUAL_ORIENTATIONS: (userId) =>
    `${API_BASE_URL}/api/orientation/v1/getUserSexualOrientations/${userId}`,

  UPDATE_SEXUAL_ORIENTATIONS: (userId) =>
    `${API_BASE_URL}/api/orientation/v1/updateUserSexualOrientation/${userId}`,

  GET_SHOW_TYPE: (userId) =>
    `${API_BASE_URL}/api/showType/v1/getShowType/${userId}`,

  UPDATE_SHOW_TYPE: `${API_BASE_URL}/api/showType/v1/updateShowType`,
};

export default API_BASE_URL;
