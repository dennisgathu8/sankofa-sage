export const MAAT_LAWS = [
    { id: 1, law: "I have not committed sin.", meaning: "Purity of intent and action." },
    { id: 2, law: "I have not committed robbery with violence.", meaning: "Respect for the property and personhood of others." },
    // ... more would be added here
    { id: 42, law: "I have not polluted the water.", meaning: "Preservation of the source of life and the environment." }
];

export const getRandomMaatLaw = () => {
    const index = Math.floor(Math.random() * MAAT_LAWS.length);
    return MAAT_LAWS[index];
};
