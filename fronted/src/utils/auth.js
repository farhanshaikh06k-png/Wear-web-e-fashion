export const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
};

export const getUserId = () => {
  const user = getUser();
  return user?._id || null;
};