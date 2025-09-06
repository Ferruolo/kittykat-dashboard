export interface Customer {
    id: string;
    customer_first: string;
    customer_last: string;
    customer_email: string;
    created_at: Date;
}

export interface Account {
    id: string;
    balance: number;
    customer_id: string;
    created_at: Date;
}

export interface Transaction {
    id: string;
    amount: number;
    sender_account_id: string;
    receiver_account_id: string;
    created_at: Date;
}
