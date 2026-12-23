export interface IUser {
  id: number;
  name: string;
  email: string;
  age?: number;
}

export interface IAdmin extends IUser {
  role: string;
  permissions: string[];
}

export let uploadStatus: 'loading' | 'success' | 'error' = 'loading';
export let textFormat: 'uppercase' | 'lowercase' | 'capitalize' = 'uppercase';

export const users: IUser[] = [
  { id: 1, name: 'Ahmed', email: 'ahmed@mail.com', age: 25 },
  { id: 2, name: 'Sara', email: 'sara@mail.com', age: 17 },
  { id: 3, name: 'Ali', email: 'ali@mail.com' },
];
export const adultUsers = users.filter((user) => user.age !== undefined && user.age >= 18);

export function sum(a: number, b: number): number {
  return a + b;
}

export function formatText(
  text: string,
  format: 'uppercase' | 'lowercase' | 'capitalize',
): string {
  if (format === 'uppercase') {
    return text.toUpperCase();
  } else if (format === 'lowercase') {
    return text.toLowerCase();
  } else {
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  }
}

export function removeSymbol(text: string, symbol: string): string {
  return text.replaceAll(symbol, '');
}


