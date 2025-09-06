'use client'
import {Card} from "@/components/ui/card";
import {Input} from "@/components/ui/input";
import {Button} from "@/components/ui/button";
import {ChangeEvent, useState} from "react";
import {Account, Customer} from "@/types/dbModels";
import { Toaster } from "@/components/ui/sonner";
import {toast} from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { createCustomer } from "@/lib/api";


export default function Home() {
    const [customerId, setCustomerId] = useState<string | null>(null);
    const [customerData, setCustomerData] = useState<Customer | null>(null);
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [newAccountAmount, setNewAccountAmount] = useState<string>('');


    const [sourceAccountId, setSourceAccountId] = useState<string | null>(null);
    const [targetAccountId, setTargetAccountId] = useState<string | null>(null);
    const [sendAmount, setSendAmount] = useState<string>('');

    const [showModal, setShowModal] = useState<boolean>(false);
    const [firstName, setFirstName] = useState<string>('');
    const [lastName, setLastName] = useState<string>('');
    const [email, setEmail] = useState<string>('');

    const fetchDataForCustomer = async () => {
        fetch(`/api/get-customer-data/${customerId}`, {
            method: 'get', headers: {
                'Content-Type': 'application/json'
            },
        }).then(res => res.json()).then(data => {
            console.log(data)
            setCustomerData(data.customerData)
            setAccounts(data.accountsData.accounts)
        }).catch(err => {
            console.log(err)
            toast("Account not found")
        })
    }

    const createNewAccount = async () => {
        const balance = parseFloat(newAccountAmount);
        if (isNaN(balance) || balance < 0) {
            toast("Please enter a valid balance");
            return;
        }
        
        try {
            const response = await fetch(`/api/create-new-account`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    customer_id: customerId,
                    balance: balance
                })
            });

            if (!response.ok) {
                throw new Error('Failed to create account');
            }

            await response.json();
            fetchDataForCustomer();
            toast("Account created successfully");
            setNewAccountAmount('');
        } catch (error) {
            console.error(error);
            toast("Failed to create account");
        }
    }

    const sendTransfer = async () => {
        const amount = parseFloat(sendAmount);
        if (!sourceAccountId || !targetAccountId || isNaN(amount) || amount <= 0) {
            toast("Please fill in all fields with valid values");
            return;
        }

        try {
            const response = await fetch('/api/send-transfer', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    sender_account_id: sourceAccountId,
                    receiver_account_id: targetAccountId,
                    amount: amount
                })
            });

            if (!response.ok) {
                throw new Error('Failed to send transfer');
            }

            await response.json();
            fetchDataForCustomer();
            toast("Transfer sent successfully");
            setSourceAccountId(null);
            setTargetAccountId(null);
            setSendAmount('');
        } catch (error) {
            console.error(error);
            toast("Failed to send transfer - please check that all data is valid");
        }
    }

    const handleCreateCustomer = async () => {
        if (!firstName || !lastName || !email) {
            toast("Please fill in all fields");
            return;
        }

        try {
            const newCustomer = await createCustomer(firstName, lastName, email);
            toast("Customer created successfully");
            setCustomerId(newCustomer.id);
            setCustomerData(newCustomer);
            setAccounts([]);
            setShowModal(false);
            setFirstName('');
            setLastName('');
            setEmail('');
        } catch (error) {
            console.error(error);
            toast("Failed to create customer");
        }
    }



    console.log(accounts)
    return (<div className='w-full min-h-screen flex flex-col justify-center  p-4'>
        <Toaster/>
        <Card className='m-auto w-4/5 p-4'>
            <div>
              <span>
                    Customer ID:
              </span>
              <span>
                  <Input value={customerId ?? ''} onChange={(e) => setCustomerId(e.target.value)}/>
              </span>
            </div>
            <Button onClick={() => fetchDataForCustomer()}>
                View Accounts
            </Button>
            <Button onClick={() => setShowModal(true)}>
               Create New Customer
            </Button>
        </Card>
        {customerData && <Card className='m-auto w-4/5 p-4'>
            <h3 className='text-2xl font-bold'>
                Customer Data
            </h3>
            <ul>
                <li>
                    First Name: {customerData.customer_first}
                </li>
                <li>
                    Last Name: {customerData.customer_last}
                </li>
                <li>
                    Email: {customerData.customer_email}
                </li>
                <li>
                    Created At: {String(customerData.created_at)}
                </li>

            </ul>
        </Card>}
        {customerData && <Card  className='m-auto w-4/5 p-4'>
            <h3 className='text-2xl font-bold'>
               Accounts
            </h3>
            {
                accounts.map((account, idx) => {
                    return <Card key={idx} className='p-4'>
                       <span>Account ID: {account.id}</span>
                        <span>Balance: {account.balance}</span>
                        <span>Created At: {String(account.created_at)}</span>
                    </Card>
                })
            }
            <Card className='p-4'>
                <h6 className='text-lg font-bold'>
                    Create Account
                </h6>
                        <div>
                            <span>Initial Balance </span>
                            <span className='w-3'><Input type='number' value={newAccountAmount} onChange={(e: ChangeEvent<HTMLInputElement>)=> setNewAccountAmount(e.target.value) }/> </span>
                        </div>
                    <Button onClick={createNewAccount}>
                        Create Account
                    </Button>
            </Card>
        </Card>}
        <Card className='m-auto w-4/5 p-4'>
            <div>
              <span>
                  Source:
              </span>
                <Input value={sourceAccountId ?? ''} onChange={(e) => setSourceAccountId(e.target.value)}/>

            </div>
            <div>
               <span>
                  Target:

              </span>
                <Input value={targetAccountId ?? ''} onChange={(e) => setTargetAccountId(e.target.value)}/>

            </div>
            <div>
              <span>
                  Amount:
              </span>
                <Input type='number' value={sendAmount} onChange={(e: ChangeEvent<HTMLInputElement>)=> setSendAmount(e.target.value)}/>
            </div>
            <Button onClick={sendTransfer}>
                Send Money
            </Button>
        </Card>

        <Dialog open={showModal} onOpenChange={setShowModal}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create New Customer</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">First Name</label>
                        <Input 
                            value={firstName} 
                            onChange={(e) => setFirstName(e.target.value)}
                            placeholder="Enter first name"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Last Name</label>
                        <Input 
                            value={lastName} 
                            onChange={(e) => setLastName(e.target.value)}
                            placeholder="Enter last name"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <Input 
                            type="email"
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter email"
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setShowModal(false)}>
                        Cancel
                    </Button>
                    <Button onClick={handleCreateCustomer}>
                        Create Customer
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    </div>);
}
