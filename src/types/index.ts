export type Contact = {
    id: string;
    name: string;
    phone: string;
    email: string; 
};

export type ContactFormData = Omit<Contact, 'id'> & {
    id?: string;
};

export enum ViewType {
    LIST = 'LIST',
    FORM = 'FORM',
}