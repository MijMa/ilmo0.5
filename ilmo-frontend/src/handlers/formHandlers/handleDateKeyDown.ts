export const handleDateKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
  const allowedControls = [
    "Backspace","Delete","Tab","Enter",
    "ArrowLeft","ArrowRight","ArrowUp","ArrowDown",
    "Home","End"
  ];
  if (allowedControls.includes(e.key)) return; //If allowed key, return. on return the action runs normally
  if ((e.ctrlKey || e.metaKey) && ["a","c","v","x"].includes(e.key.toLowerCase())) return; //also allow common shortcuts
  if (!/^[0-9]$/.test(e.key)) e.preventDefault(); //For all other keys, check if its a digit, if not, block input using preventdefault
};
