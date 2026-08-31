
export const loginUser = async (account, password) => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const cleanAccount = (account || '').trim();

  const username = cleanAccount.includes('@')
    ? cleanAccount.split('@')[0]
    : cleanAccount;

  const displayName = username
    .replace(/[._-]/g, ' ')
    .toUpperCase();

  const user = {
    id: `user-${Date.now()}`,
    email: cleanAccount,
    username,
    name: displayName,
  };

  return {
    success: true,
    user,
    token: `mock-jwt-token-${Date.now()}`,
  };
};

export const logoutUser = async () => {
  return { success: true };
};

