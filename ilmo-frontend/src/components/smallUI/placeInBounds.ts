


type placeInBoundstype = (
    element: HTMLDivElement,
) => void;

//A function for forcibly setting absolutely positioned html elements into screen
// so that they won't clip outside of the screen
//Funktio pitkälti netistä revitty, toteutusta voisi hioa niin, että auto propin sijaan
// siirreltäisiin komponenttia sen itsensä leveyden verran
export const placeInBounds: placeInBoundstype = (element) => {

        if (element === null) {return}

        const screenPadding = 2;

        const placeholderRect = element.getBoundingClientRect();
        const dropdownRect = element.getBoundingClientRect();
        
        const dropdownRightX = dropdownRect.x + dropdownRect.width;
        const placeholderRightX = placeholderRect.x + placeholderRect.width;

        if (dropdownRect.x < 0) {
            element.style.left = '0';
            element.style.right = 'auto';
            element.style.transform = `translateX(${-placeholderRect.x + screenPadding}px)`;
        } else if (dropdownRightX > window.outerWidth) {
            element.style.left = 'auto';
            element.style.right = '0';
            element.style.transform = `translateX(${(window.outerWidth - placeholderRightX) - screenPadding}px)`;
        }
}