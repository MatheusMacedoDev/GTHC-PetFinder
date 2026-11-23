export function getAgeLabel(birthDate: string) {
    const [year, month, day] = birthDate.split("-").map(Number);
    const birth = new Date(year, month - 1, day);
    const today = new Date();

    let months =
        (today.getFullYear() - birth.getFullYear()) * 12 +
        today.getMonth() -
        birth.getMonth();

    if (today.getDate() < birth.getDate()) {
        months -= 1;
    }

    months = Math.max(0, months);

    if (months < 1) return "Menos de 1 mês";
    if (months < 12) return `${months} ${months === 1 ? "mês" : "meses"}`;

    const years = Math.floor(months / 12);

    return `${years} ${years === 1 ? "ano" : "anos"}`;
}
