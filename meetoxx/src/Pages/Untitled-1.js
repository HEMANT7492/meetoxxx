const token = localStorage.getItem("token"); // ⭐ important

const res = await axios.get(
  `${BASE}/api/user/v1/findUsersByKeyword`,
  {
    params: {
      id: user.id,
      keyword,
      page: 1,
    },
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);
