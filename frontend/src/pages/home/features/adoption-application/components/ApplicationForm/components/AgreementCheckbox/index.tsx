import "./index.css";

import Checkbox from "../../../../../../../../components/Checkbox";

type AgreementCheckboxProps = {
    checked: boolean;
    onChange: (checked: boolean) => void;
};

export default function AgreementCheckbox({
    checked,
    onChange,
}: AgreementCheckboxProps) {
    return (
        <Checkbox
            className="adoption-application-agreement"
            checked={checked}
            onChange={onChange}
        >
            Confirmo que todos da casa estão de acordo com a adoção.
        </Checkbox>
    );
}
