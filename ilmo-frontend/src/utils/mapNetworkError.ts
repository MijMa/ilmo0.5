import { IlmoittautumisError } from "src/types/networkErrors/ilmoittautumisError";


type mapNetworkErrorType = (
    error: IlmoittautumisError
) => string | undefined;

export const mapNetworkError: mapNetworkErrorType = (error) => {
    if (!error) return; //return if there's no error
    switch (error?.status) {
    case 500:
        return "Something went wrong on the server.";

    case 404:
        return "The requested resource could not be found.";

    //400s and 403s fall through: the backend's own text says why, e.g. "Tapahtuma on täynnä"
    default:
        return error.message;
    }

}