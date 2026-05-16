
interface checkboxprops {
    name?: string,
    label: string,
    className: string,
    value: string,
    disabled?: boolean,
}

const handleClickAndChangeValue = (e: React.MouseEvent<HTMLInputElement>) => {
    const checkbox = e.currentTarget as HTMLInputElement;
    const newValue = checkbox.value === "true" ? "false" : "true";
    checkbox.value = newValue;
};

//Toteutus vanhentunut, paras toteutus pöllittävissä CreateViewParticipant TODO review
const FormCheckbox: React.FC<checkboxprops> = ({label, name, className, value, disabled}) => {

    return (
        <div>
            <div className="checkbox-div">
                <input
                    name={name}
                    type="checkbox"
                    className={className}
                    value={value}
                    checked={value === "true"}
                    onClick={handleClickAndChangeValue}
                    // onChange={(e) => handleChangeCheckbox(e, state, setState, 0)}                    
                    disabled={disabled}
                />
                <label className="checkbox-label">{label}</label>
            </div>
        </div>
    )
}

export default FormCheckbox;