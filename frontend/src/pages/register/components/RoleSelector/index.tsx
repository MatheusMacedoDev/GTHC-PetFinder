import "./index.css";

import type { UserRole } from "../../../../entities/user/model";
import { roleOptions } from "../../data";

type RoleSelectorProps = {
    value: UserRole;
    onChange: (role: UserRole) => void;
};

export default function RoleSelector({ value, onChange }: RoleSelectorProps) {
    return (
        <fieldset className="register-role-fieldset">
            <legend>Como você quer participar?</legend>
            <div className="register-role-options">
                {roleOptions.map(({ role, title, description, icon: Icon }) => (
                    <label className="register-role-option" key={role}>
                        <input
                            type="radio"
                            name="role"
                            value={role}
                            checked={value === role}
                            onChange={() => onChange(role)}
                        />
                        <span className="register-role-card">
                            <span className="register-role-icon">
                                <Icon size={17} strokeWidth={1.7} />
                            </span>
                            <span className="register-role-copy">
                                <strong>{title}</strong>
                                <small>{description}</small>
                            </span>
                        </span>
                    </label>
                ))}
            </div>
        </fieldset>
    );
}
