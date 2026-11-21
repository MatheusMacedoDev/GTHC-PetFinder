import "./index.css";

import Textarea from "../../../../../../../../components/Textarea";

type ExperienceFieldProps = {
    value: string;
    onChange: (value: string) => void;
};

export default function ExperienceField({
    value,
    onChange,
}: ExperienceFieldProps) {
    return (
        <label className="adoption-application-field adoption-application-experience">
            <span className="adoption-application-label-row">
                <span>Qual é sua experiência com pets?</span>
                <small>Opcional</small>
            </span>
            <Textarea
                value={value}
                placeholder="Conte sobre os pets que já teve, por quanto tempo e como eram os cuidados..."
                onChange={onChange}
            />
        </label>
    );
}
