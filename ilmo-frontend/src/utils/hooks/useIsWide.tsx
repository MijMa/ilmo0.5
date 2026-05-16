import { useState, useEffect } from "react";

/*
  Riippuvuus  kohtaan @media (min-width: 1750px) -> .event-description-button
*/
export function useIsWide() {
	const [isWide, setIsWide] = useState(window.innerWidth >= 1407);

	useEffect(() => {
		const onResize = () => setIsWide(window.innerWidth >= 1407);
		window.addEventListener("resize", onResize);
		return () => window.removeEventListener("resize", onResize);
	}, []);

	return isWide;
}
