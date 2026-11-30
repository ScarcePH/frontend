export interface CustomerObj {
    id:string|'',
    name:string,
    address:string,
    phone:string,
    sender_id:string
}

export interface MessengerCustomerObj {
    id:string,
    name:string,
  
}

export interface MessengerCustomerPage {
    customers: MessengerCustomerObj[],
    next_cursor: string | null
}