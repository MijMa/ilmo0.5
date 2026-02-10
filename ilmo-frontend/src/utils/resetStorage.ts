
const resetStorage = async (e: React.MouseEvent<HTMLAnchorElement>) => {
  e.preventDefault();
  // 🧹 Clear localStorage
  localStorage.clear();

  // 🧼 Clear sessionStorage
  sessionStorage.clear();
};

export { resetStorage };
