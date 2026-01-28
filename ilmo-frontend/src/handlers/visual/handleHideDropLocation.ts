

//Removes the css hilight class from the tartget element
const handleHideDropLocation = (e: React.DragEvent<HTMLDivElement>, classString: string) => {
    e.currentTarget.classList.remove(classString);
};

export { handleHideDropLocation };