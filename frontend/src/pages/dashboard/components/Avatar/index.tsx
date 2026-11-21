import "./index.css";

type AvatarSize = "sm" | "md";

type AvatarProps = {
    name: string;
    size?: AvatarSize;
};

function getInitials(name: string) {
    const [first, ...rest] = name.trim().split(/\s+/);
    const last = rest.at(-1) ?? "";

    return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
}

export default function Avatar({ name, size = "md" }: AvatarProps) {
    return (
        <span className={`dashboard-avatar dashboard-avatar-${size}`}>
            {getInitials(name)}
        </span>
    );
}
