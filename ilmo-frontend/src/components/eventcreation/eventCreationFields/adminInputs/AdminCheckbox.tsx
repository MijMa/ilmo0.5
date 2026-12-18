import "src/styles/components/smallUI/formcheckbox.css";


interface checkboxprops {
    label?: string,
    containerClasses?: string;
    labelClasses?: string,
    className?: string,
    size?: "default" | "small" | "big",
    value?: boolean,
    setValue?: (e: boolean) => void;
    onChange?: (e: boolean) => void;
    disabled?: boolean,
}

const AdminCheckbox: React.FC<checkboxprops> = ({
    label,
    containerClasses,
    labelClasses,
    className,
    size,
    value,
    setValue,
    onChange,
    disabled
}) => {

    const sizeSelection = size && "checkbox-size-" + size; 
    const classes = [
        className ? className : "form-input-checkbox form-checkbox-white",
        size ? sizeSelection : "checkbox-size-default",
        (disabled === true) && "form-button-disabled"
    ].filter(Boolean).join(" ");

    return (
        <div>
            <div className={containerClasses + " checkbox-div"}>
                <input
                    type="checkbox"
                    className={classes + " clear-checkbox"}
                    // value={value === false ? "false" : "true"} //Don't use this, confuses usage, use target.checked for checkbox
                    checked={value}
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => {
                        const valAfterChange = e.target.checked;
                        //This is in danger of becoming callback hell levels of unreadable, took me a while to get it
                        setValue && setValue(valAfterChange); //invert the controlled value after click
                        onChange ? onChange(valAfterChange) : {}; //pass orig func args + e
                    }}
                    disabled={disabled}
                />
                {label && <label className={labelClasses + " checkbox-label"}>{label}</label>}
            </div>
        </div>
    )
}

export default AdminCheckbox;