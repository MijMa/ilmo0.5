import "src/styles/formcreation/eventcreation.css"

interface CCprops {
    state: {[key: string]: any};
    formlink: string;
}


const ConfirmCreation: React.FC<CCprops> = ({state, formlink}) => {
    
    return(
        <div className="confirmcreation-container">
            <strong className="confirm-form-infotext">Tässä linkkisi juuri luotuun kyselyyn:</strong>
            <div className="confirm-form-contents">
                <div className="confirmcreation-linkcontainer1">
                    <a className="confirm-form-link-active" href={formlink}>{formlink}</a>
                </div>
                <div className="confirmcreation-linkcontainer2">
                    <span className="confirm-form-link-dead">{formlink}</span>
                </div>
            </div>
        </div>
    )
}

export default ConfirmCreation;