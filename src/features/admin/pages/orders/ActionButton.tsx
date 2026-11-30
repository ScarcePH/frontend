import ConfirmationDialog from "../../component/confirmation";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useOrders } from "@/features/admin/hooks/useOrders";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const variationStatus = [
    'onhand',
    'preorder',
    'sold'
]
export function OrderButtons({ status, order_id }: { status: string, order_id:number}){
    const {
        handleUpdateOrder, 
        setCancelReason, 
        setOrderStatus, 
        setReceivedPayment, 
        cancel_reason,
        setRelease
    }=useOrders(status,order_id)

    const cancelOrderAction = (
        <ConfirmationDialog
            title="Cancel Order"
            description="NOTE: We'll message the customer for this reason"
            confirm={handleUpdateOrder}
            input={
                <>
                    <Textarea
                        className="mt-2 mb-2"
                        placeholder="Failed to pickup/Deliver"
                        onChange={(e)=>setCancelReason(e.target.value)}
                        value={cancel_reason}
                    />
                    <Select onValueChange={(value)=>setRelease(value)}>
                        <SelectTrigger className="text-xs">
                            <SelectValue placeholder="onhand" className="text-xs w-full"/>
                        </SelectTrigger>
                        <SelectContent className="text-xs">
                            {variationStatus.map((variationStatusValue)=>(
                                <SelectItem value={variationStatusValue} key={variationStatusValue}>
                                    {variationStatusValue}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </>
            }
            isLoading={false}
        >
            <Button size="sm" variant="outline" onClick={()=>setOrderStatus('cancelled')}>
                Return to sender
            </Button>
        </ConfirmationDialog>
    )

    switch (status) {
        case "pending":
            return (
            <>
                <ConfirmationDialog
                    title="Reject Order"
                    description="NOTE: We'll message the customer for this reason"
                    confirm={handleUpdateOrder}
                    input={
                        <Textarea 
                            className="mt-2 mb-2"
                            placeholder="Invalid payment."
                            onChange={(e)=>setCancelReason(e.target.value)} 
                            value={cancel_reason}
                        />
                    }
                    isLoading={false}
                    
                >
                    <Button size={'sm'} variant="outline" onClick={()=>setOrderStatus('cancelled')}>
                        Reject
                    </Button>
                </ConfirmationDialog>

                <ConfirmationDialog
                    title="Accept order"
                    description="Verify payment and input amount received"
                    confirm={handleUpdateOrder}
                    input={
                        <Input 
                            className="mt-2 mb-2"
                            placeholder="₱7,500.00"
                            type="number"
                            onChange={(e)=>setReceivedPayment(Number(e.target.value))} 
                        />
                    }
                    isLoading={false}
                >
                    <Button size={'sm'} onClick={()=>setOrderStatus('confirmed')}>
                        Confirm
                    </Button>
                </ConfirmationDialog>
            </>
            )
            break;
        case "confirmed":
            return (
            <>
                {cancelOrderAction}
                <ConfirmationDialog
                    title="Move order to shipping queue"
                    description="Mark this order as ready to ship."
                    confirm={handleUpdateOrder}
                    input={<></>}
                    isLoading={false}
                >
                    <Button size={'sm'} onClick={()=>setOrderStatus('to_ship')}>
                        To ship
                    </Button>
                </ConfirmationDialog>
                <ConfirmationDialog
                    title="Complete order"
                    description="Please confirm if costumer received order & COD/COP payments release in your account"
                    confirm={handleUpdateOrder}
                    input={<></>}
                    isLoading={false}
                >
                    <Button size={'sm'} onClick={()=>setOrderStatus('completed')} >
                        Mark as completed
                    </Button>
                </ConfirmationDialog>
            </>
            )
            break;
        case "to_ship":
            return (
                <>
                    {cancelOrderAction}
                    <ConfirmationDialog
                        title="Mark order as shipped"
                        description="Confirm that this order has been handed to the carrier."
                        confirm={handleUpdateOrder}
                        input={<></>}
                        isLoading={false}
                    >
                        <Button size="sm" onClick={()=>setOrderStatus('shipped')}>
                            Mark as shipped
                        </Button>
                    </ConfirmationDialog>
                </>
            )
        case "shipped":
            return (
                <>
                    {cancelOrderAction}
                    <ConfirmationDialog
                        title="Complete order"
                        description="Please confirm if the customer received the order and any COD/COP payment has been released."
                        confirm={handleUpdateOrder}
                        input={<></>}
                        isLoading={false}
                    >
                        <Button size="sm" onClick={()=>setOrderStatus('completed')}>
                            Mark as completed
                        </Button>
                    </ConfirmationDialog>
                </>
            )
        default:
            break;
    }
}