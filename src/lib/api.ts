import { Customer, Account } from '@/types/dbModels';

const API_BASE_URL = process.env.API_URL || 'http://localhost:8000';

export async function getCustomerData(customerId: string): Promise<Customer> {
  const url =  `${API_BASE_URL}/get-customer-data/${customerId}`

  const response = await fetch(url);
  
  if (!response.ok) {
    console.log(response)
    throw new Error(`Failed to fetch customer data: ${response.statusText}`);
  }
  
  return response.json();
}

export async function getAllAccounts(customerId: string): Promise<Account[]> {
  const response = await fetch(`${API_BASE_URL}/get-all-accounts/${customerId}`);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch accounts: ${response.statusText}`);
  }
  
  return response.json();
}

export async function createNewAccount(customerId: string, balance: number): Promise<Account> {
  const response = await fetch('/api/create-new-account', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      customer_id: customerId,
      balance
    })
  });
  
  if (!response.ok) {
    throw new Error(`Failed to create account: ${response.statusText}`);
  }
  
  return response.json();
}

export async function sendTransfer(senderAccountId: string, receiverAccountId: string, amount: number) {
  const response = await fetch('/api/send-transfer', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      sender_account_id: senderAccountId,
      receiver_account_id: receiverAccountId,
      amount
    })
  });
  
  if (!response.ok) {
    throw new Error(`Failed to send transfer: ${response.statusText}`);
  }
  
  return response.json();
}

export async function createCustomer(firstName: string, lastName: string, email: string): Promise<Customer> {
  const response = await fetch('/api/create-customer', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      first_name: firstName,
      last_name: lastName,
      email
    })
  });
  
  if (!response.ok) {
    throw new Error(`Failed to create customer: ${response.statusText}`);
  }
  
  return response.json();
}
