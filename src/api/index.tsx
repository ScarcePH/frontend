import { toast } from "sonner";
import api from "./setup";
import type { AddShipmentParams, UpdateOrderParams, UpdateReceivedPaymentParams, VariationParams } from "@/features/admin/types/api";
import type {
    CustomerObj,
    MessengerCustomerObj,
    MessengerCustomerPage,
} from "@/features/admin/types/customer";
import type { ProductCategory } from "@/types/category";
import type {
    CreatePurchasePayload,
    Purchase,
    PurchaseQuery,
    PurchaseStatementResponse,
} from "@/features/admin/types/purchase";

async function 
LoginAPI(email: string, password: string) {
    try {
        const response = await api.post("/auth/login", {
            email,
            password,
        });
        return response.data;
    } catch (error) {
        throw error;
    }
}

async function CheckToken() {
    try {
        const response = await api.get("/auth/validate");
        return response.data;
    } catch (error) {
        throw error;
    }
}

async function GetOrder(status:string, from:string, to:string){
    try {
        const response = await api.get("/orders/get-all?status="+status+"&from="+from+"&to="+to)
        return response.data
    } catch (error) {
        throw error;
    }
}



async function UpdateOrder(payload:UpdateOrderParams){
    try {
        const response = await api.post('/orders/update-status',payload)
        return response.data
    } catch (error) {
        throw error;
    }
}

async function UpdateReceivedPayment(payload: UpdateReceivedPaymentParams) {
    const response = await api.post('/orders/update-payment', payload)
    return response.data
}

async function GetAllInventory(){
    try {
        const response = await api.get('/inventory/get-all')
        return response.data
    } catch (error) {
        throw error;
        
    }
}

async function CreatePair(name:string, description:string, category:ProductCategory, file: File|null){
    const formData = new FormData()
    formData.append("file", file as Blob) 
    formData.append("name", name)
    formData.append("description", description)
    formData.append("category", category)
    try {
        const response = await api.post('/inventory/create', formData,{
            headers: {
                "Content-Type": "multipart/form-data"
            }
        })
        toast.success('Successfully created pair')
        return response.data
    } catch (error) {
        toast.error(
            error instanceof Error ? error.message : "Failed to add new pair"
        );
        throw error
    }
}

async function CreateVariation(inventory_id:number, variations:VariationParams[]){
    const formData = new FormData();
    formData.append("inventory_id", String(inventory_id));

    const cleanedVariations = variations.map((variation, index) => {
        variation.files?.forEach((file) => {
            formData.append(`images[${index}]`, file);
        });

        const { files, ...rest } = variation;
        return rest;
    });

    formData.append("variations", JSON.stringify(cleanedVariations));
    
    try {
        const response = await api.post('/inventory/create-variation',formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        })
        if(response.data){
            toast.success(response.data.message)
        }
        return response.data
    } catch (error) {
        toast.error(
            error instanceof Error ? error.message : "Failed to add new pair"
        );
        throw error
    }
}

async function GetDashboardSummary(){
    try {
        const response = await api.get('/dashboard/summary')
        return response.data
    } catch (error) {
         toast.error(
            error instanceof Error ? error.message : "Failed to add new pair"
        );
        throw error
    }
}

async function GetBestSeller(){
    try {
        const response = await api.get('dashboard/bestseller')
        return response.data
    } catch (error) {
        toast.error(
            error instanceof Error ? error.message : "Failed to add new pair"
        );
        throw error
    }
}

async function SalesBarChart(){
    try {
        const response = await api.get("/dashboard/sales-bar-chart")
        return response.data
    } catch (error) {
        toast.error(
            error instanceof Error ? error.message : "Failed to fetch sales bar chart data"
        );
        throw error
    }
}

async function CostLineChart(){
    try {
        const response = await api.get("/dashboard/cc-statement")
        return response.data
    } catch (error) {
        toast.error(
            error instanceof Error ? error.message : "Failed to fetch cost line chart data"
        );
        throw error
    }
}

async function GetPurchaseStatement(start_date: string, end_date: string): Promise<PurchaseStatementResponse>{
    try {
        const response = await api.get("/dashboard/purchase-statement", {
            params: { start_date, end_date }
        })
        return response.data
    } catch (error) {
        toast.error(
            error instanceof Error ? error.message : "Failed to fetch purchase statement"
        );
        throw error
    }
}

async function CreatePurchase(payload: CreatePurchasePayload): Promise<{ message: string; purchase: Purchase }>{
    try {
        const response = await api.post("/purchases", payload)
        toast.success(response.data.message ?? "Purchase record created")
        return response.data
    } catch (error) {
        toast.error(
            error instanceof Error ? error.message : "Failed to create purchase record"
        );
        throw error
    }
}

async function UpdatePurchase(id: number, payload: CreatePurchasePayload): Promise<{ message: string; purchase: Purchase }>{
    try {
        const response = await api.put(`/purchases/${id}`, payload)
        toast.success(response.data.message ?? "Purchase record updated")
        return response.data
    } catch (error) {
        toast.error(
            error instanceof Error ? error.message : "Failed to update purchase record"
        )
        throw error
    }
}

async function DeletePurchase(id: number): Promise<{ message: string }>{
    try {
        const response = await api.delete(`/purchases/${id}`)
        toast.success(response.data.message ?? "Purchase record deleted")
        return response.data
    } catch (error) {
        toast.error(
            error instanceof Error ? error.message : "Failed to delete purchase record"
        )
        throw error
    }
}

async function GetPurchases(params: PurchaseQuery = {}): Promise<{purchases: Purchase[]}>{
    try {
        const response = await api.get("/purchases", { params })
        return response.data
    } catch (error) {
        toast.error(
            error instanceof Error ? error.message : "Failed to fetch purchase records"
        );
        throw error
    }
}

async function GetPurchase(id: number): Promise<{purchase: Purchase}>{
    try {
        const response = await api.get(`/purchases/${id}`)
        return response.data
    } catch (error) {
        toast.error(
            error instanceof Error ? error.message : "Failed to fetch purchase record"
        );
        throw error
    }
}

async function GetIncomeStatement(start_date: string, end_date: string){
    try {
        const response = await api.get("/dashboard/income-statement", {
            params: { start_date, end_date }
        })
        return response.data
    } catch (error) {
        toast.error(
            error instanceof Error ? error.message : "Failed to fetch income statement"
        );
        throw error
    }
}

async function GetCustomers(){
    try {
        const response = await api.get('customer/get-all-from-messenger')
        return response.data.customers
    } catch (error) {
        toast.error(
            error instanceof Error ? error.message : "Failed to get customers"
        );
        throw error
    }
}

async function CreateCustomer(payload:CustomerObj){
    try {
        const {id, ...rest} = payload;
        const response = await api.post('customer/create', rest)
        toast.success('Successfully created customer')
        return response.data
    } catch (error) {
        toast.error(
            error instanceof Error ? error.message : "Failed to create customer"
        );
        throw error
    }
}

async function GetAllAvailablePairs(){
     try {
        const response = await api.get('inventory/get-all-available')
        return response.data
    } catch (error) {
        toast.error(
            error instanceof Error ? error.message : "Failed to get customers"
        );
        throw error
    }
}

async function CreateOrder(payload:{customer_id:string, inventory_id:number, variation_id:number, status: string, received_amount:string}){
    try {
        const res = await api.post('save-order', payload)
        toast.success('Order created successfully')
        return res.data
    } catch (error) {
        toast.error(
            error instanceof Error ? error.message : "Failed to get customers"
        );
        throw error
    }
}

async function ChangePassword(new_password:string, password:string ){
    try {
        const res = await api.post('auth/change-password', {new_password, password})
        toast.success('Password changed successfully')
        return res.data
    } catch (error) {
          toast.error(
            error instanceof Error ? error.message : "Failed to change password"
        );
        throw error
    }
}

async function AddShipment(payload: AddShipmentParams){
    try {
        const res = await api.post('orders/add-shipment', payload)
        toast.success('Shipment saved successfully')
        return res.data
    } catch (error) {
        toast.error(
            error instanceof Error ? error.message : "Failed to save shipment"
        );
        throw error
    }
}

async function GetMessengerCustomer(after?: string): Promise<MessengerCustomerPage>{
    try {
        const res = await api.get('customer/get-messenger-customer', {
            params: after ? { after } : undefined
        })
        const response: unknown = res.data

        if (Array.isArray(response)) {
            return {
                customers: response.flatMap((customer): MessengerCustomerObj[] =>
                    isMessengerCustomer(customer) ? [customer] : []
                ),
                next_cursor: null
            }
        }

        if (typeof response !== 'object' || response === null) {
            throw new Error('Invalid Messenger customers response')
        }

        const page = response as Partial<MessengerCustomerPage>
        if (!Array.isArray(page.customers)) {
            throw new Error('Invalid Messenger customers response')
        }

        return {
            customers: page.customers.flatMap((customer): MessengerCustomerObj[] =>
                isMessengerCustomer(customer) ? [customer] : []
            ),
            next_cursor: typeof page.next_cursor === 'string' ? page.next_cursor : null
        }
    } catch (error) {
        toast.error(
            error instanceof Error ? error.message : "Failed to get messenger customers"
        );
        throw error
    }
}

function isMessengerCustomer(value: unknown): value is MessengerCustomerObj {
    if (typeof value !== 'object' || value === null) return false
    const customer = value as Partial<MessengerCustomerObj>
    return typeof customer.id === 'string' && customer.id.length > 0
        && typeof customer.name === 'string'
}
export { 
    LoginAPI, 
    CheckToken,
    UpdateOrder, 
    UpdateReceivedPayment,
    GetAllInventory, 
    CreatePair,
    CreateVariation,
    GetDashboardSummary,
    GetBestSeller,
    GetOrder,
    GetCustomers,
    GetAllAvailablePairs,
    CreateCustomer,
    CreateOrder,
    ChangePassword,
    AddShipment,
    GetMessengerCustomer,
    SalesBarChart,
    CostLineChart,
    GetPurchaseStatement,
    CreatePurchase,
    UpdatePurchase,
    DeletePurchase,
    GetPurchases,
    GetPurchase,
    GetIncomeStatement
};
