import { faker } from '@faker-js/faker';

export const ELIGIBLE_AGES = [18, 19, 74, 75];
export const INELIGIBLE_AGES = [17, 76];

function dobForAge(age: number) {
  const date = new Date();
  date.setFullYear(date.getFullYear() - age);
  return date.toLocaleDateString('en-CA'); // YYYY-MM-DD in local time
}

export function createUser(age = 30) {
    return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    dob: dobForAge(age),
    country: 'US',
    postalCode: '77002',
    houseNumber: '42',
    street: 'Test Street',
    city: 'Houston',
    state: 'Texas',
    phone: faker.string.numeric(10),
    email: `qa.${faker.string.uuid()}@example.com`,
    password: `Aa1!${faker.string.alphanumeric(12)}`,
  };
}

export const createEligible = () => createUser(faker.helpers.arrayElement(ELIGIBLE_AGES));
export const createIneligible = () => createUser(faker.helpers.arrayElement(INELIGIBLE_AGES));

export type NewUser = ReturnType<typeof createUser>;
