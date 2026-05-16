

//Adds the css hilight class to the tartget element
const handleShowDropLocation = (e: React.PointerEvent<HTMLDivElement>, classString: string) => {
    e.preventDefault() //Enables ondrop to work
    e.currentTarget.classList.add(classString);
};

export { handleShowDropLocation };