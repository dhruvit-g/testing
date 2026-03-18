export interface User {
  id: number;
  username: string;
  password?: string;
}

export class LoginDto {
  username!: string;
  password!: string;
}
