interface IPerson {
    name: string;
    age: number;
    gender: 'male' | 'female';
}

interface IEmployee extends IPerson {
    company: string;
}

export function getPersons(): IPerson[];

export function personToString(person: IPerson | IEmployee): string;
