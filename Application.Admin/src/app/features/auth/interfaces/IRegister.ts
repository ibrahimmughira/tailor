export interface IRegister {
    fullName: string;
    email: string;
    password: string;
    factoryRole: 'admin' | 'supervisor' | 'operator' | 'quality';

}