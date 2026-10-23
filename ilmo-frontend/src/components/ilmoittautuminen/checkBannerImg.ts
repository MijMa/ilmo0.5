import aurinkoURL from "assets/images/mun_aurinko.png"

type checkBannerImgType = (
    imgURL: string | undefined | null,
) => string | undefined;

export const checkBannerImg: checkBannerImgType = (imgURL) => {

    //Voisin käyttää tämmöistä checkii varmistamaan et admini antaa toivotun urlin:
    // try {
    //     const url = new URL(imgURL);

    //     return ( //Returnaa true mikäli kummatkin checkit onnistuu
    //         url.protocol === "https:" &&
    //         url.hostname === "images.example.com"
    //     );
    // } catch {
    //     return false;
    // }

    const returnURL = imgURL ? imgURL : aurinkoURL;
    return returnURL;
}