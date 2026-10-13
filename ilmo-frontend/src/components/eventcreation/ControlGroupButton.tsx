import { Ilmoittautumislomake } from "src/types/form-types";
import { updateGroups } from "src/utils/cleanup/updateGroups";

interface ControlGroupButtonProps {
    groupnum: number | null,
    setState: React.Dispatch<React.SetStateAction<Ilmoittautumislomake>>,
    path: string;
    disableinputs: boolean | undefined;
}

const ControlGroupButton: React.FC<ControlGroupButtonProps> = ({
    groupnum,
    setState,
    path,
    disableinputs,
}) => {

    const classes = " " + [
        (groupnum === 0 || groupnum === null) && "",
        (groupnum === 1) && "form-button-pink",
        (groupnum === 2) && "form-button-pink2",
        (groupnum === 3) && "form-button-pink3",
    ].filter(Boolean).join(" ");

    return(
        <button 
            className={"labelbutton form-button-brighthover" + classes}
            role="button"
            onClick={() => {
                //Probably the unholiest function I've written
                !disableinputs && updateGroups(groupnum, path, setState);
            }}
            disabled={disableinputs}
        >
            {groupnum}
        </button>
    )
};

export { ControlGroupButton };