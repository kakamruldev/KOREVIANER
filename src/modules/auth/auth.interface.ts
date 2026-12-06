export interface IRegister {
  name: string;
  email: string;
  password: string;
  organization_name?: string | null;
}

export interface IUser{
    name:string,
    email:string,
    password:string
}