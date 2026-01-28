import { tapahtuma } from "src/types/event-types";


type HandleChangeEvent<T extends Record<string, any>> = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    setState: React.Dispatch<React.SetStateAction<T>> 
) => void;

//Event ajaa kun frontin kenttää muutetaan, browser hoitaa arvon muutoksen
//Tosin, tämä handleri sitten vielä päivittää stateen muutetun arvon ja UI päivittyy
/* 
    Huom, tämän handlerin tyypitys on poikkeuksellisen suppea yksinkertaisuuden ylläpitämiseksi
    Handleri olettaa että arvot joita se käsittelee ovat joko string tai number -tyyppisiä
    handleri ei ota kantaa esim nulleihin.

    Toimii nyt mutta saattaa vaatia tulevaisuudessa laajentamista
*/
const handleChangeEvent = <T extends Record<string, any>>(
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  setState: React.Dispatch<React.SetStateAction<T>>
) => {
    /*Tämä syntaksi tarkottaa: otetaan e.currenttargetista muuttuja nimellä value
    mikäli targetissa on property nimellä value ja nimetään se uusi property
    nimellä value ja laitetaan siihen propertyn 'value' arvo */
    const { name, value, type } = e.currentTarget;
    //In case the value is coming from a number field, make the value a number
    // Also handle the case of a empty value "" getting replaced by a annoying 0
    const parsedvalue = (type === "number" && value !== "") ? Number(value) : value; 
    
    setState(prev => ({
        ...prev,
        [name]: parsedvalue
    }));
}

export { handleChangeEvent };