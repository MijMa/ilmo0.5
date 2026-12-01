
type ClickHandlerArgs = (
    e: React.MouseEvent,
    inputRef: HTMLInputElement,
) => void;

//yo tuleeks tähän inputref vai labelref
//Sanoisin et label on se onclick ja input on se checked arvon/propin omistaja
// Eli e saadaan implisiittisesti tästä eventistä eli meil on jo label ref

//täytyy tän kautta kutsua onradiochange? UNUSED TODO
export const handleRadioClick: ClickHandlerArgs = (e, inputRef) => {

  	console.log("asd", inputRef)
    e.preventDefault();
    e.stopPropagation();
    if (!inputRef) return;

    const input = inputRef;
    if (!input) return;

    // Manually toggle or set checked state however you want
    // (radio normally can't unselect itself)
    const nextChecked = !input.checked;
    input.checked = nextChecked;

	console.log("checked status: ", input.checked);

    // Dispatch a synthetic "change" event so React's onChange fires
    const event = new Event("change", { bubbles: true });
    input.dispatchEvent(event);
}








/* Keyboard handler (space or enter) */
export const handleKeyDown = (e: any, value: any, checked: any, onChange: any, disabled: any) => {
  if (disabled) return;
  const key = (e as React.KeyboardEvent).key;
  if (key === " " || key === "Enter") {
    e.preventDefault();
    if (checked) return;
    onChange?.(value);
  }
};
