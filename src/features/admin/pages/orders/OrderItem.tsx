import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { OrderProps } from "@/features/admin/types/Order";
import { OrderButtons } from "./ActionButton";
import { ShipmentDailog } from "./ShipmentDailog";
import { EditReceivedPayment } from "./EditReceivedPayment";


export function OrderItem ({item, data}:OrderProps){

    
    return(
        <Card className="h-auto w-full min-w-0 gap-3 p-3 text-sm sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge>
                        ORDER #{data.id}
                    </Badge>
                <p className="text-xs text-muted-foreground">{new Date(data.created_at).toLocaleString()}</p>
            </div>
            <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                <div className="size-20 shrink-0 overflow-hidden rounded-md bg-muted sm:size-28">
                    <img
                        src={item.inventory.image}
                        alt={item.inventory.name}
                        className="h-full w-full object-contain"
                    />
                </div>
                <div className="min-w-0 flex-1 space-y-1 text-left sm:text-right">
                    <Popover>
                        <PopoverTrigger asChild>
                            <button
                                type="button"
                                className="min-h-11 max-w-full break-words text-left font-semibold underline underline-offset-2 sm:text-right"
                            >
                                Payment info{data.payment?.payment_method ? ` - ${data.payment.payment_method.toLocaleUpperCase()}` : ""}
                            </button>
                        </PopoverTrigger>
                        <PopoverContent className="max-w-[calc(100vw-2rem)]">
                            <img
                                src={data?.payment?.payment_ss}
                                alt="Payment receipt"
                                className="max-h-[70vh] max-w-full object-contain"
                            />
                        </PopoverContent>
                    </Popover>
                    <p className="break-words">
                        Received: ₱{Number(data.payment?.received_amount ?? 0).toLocaleString()}
                    </p>
                    <p className="break-words">
                        Balance: ₱{Math.abs(Number(data?.payment?.to_settle ?? data.total_price)).toLocaleString()}
                    </p>
                    {data?.shipment?.tracking && (
                      <p className="break-words">
                        Tracking:
                        <a
                            className="ml-1 inline-flex min-h-11 max-w-full items-center break-all underline underline-offset-2"
                            href={`https://parcelsapp.com/en/tracking/${data.shipment.tracking}`}
                            target="_blank"
                            rel="noreferrer"
                        >
                            {data?.shipment?.tracking}
                        </a>
                      </p>
                    )}
                    <ShipmentDailog order_id={data.id} shipment={data?.shipment} />
                    <EditReceivedPayment
                        order_id={data.id}
                        received_amount={data.payment?.received_amount ?? 0}
                    />
                   
                       
                    
                </div>
            </div>
            <div className="grid min-w-0 grid-cols-1 gap-3 border-t pt-3 sm:grid-cols-2">
                <div className="min-w-0 space-y-1">
                    <p className="break-words font-medium">
                        {item.inventory.name}
                    </p>
                    <p>
                        Size: {item.variation.size} us
                    </p>
                    <p>
                        Price: ₱{Math.abs(data.total_price).toLocaleString()}
                    </p>         
                </div>
                <div className="min-w-0 space-y-1 break-words sm:text-right">
                    {/* <p className="font-bold underline">
                        Shipping info
                    </p> */}
                    <p>
                        {data.customer.name}
                    </p>
                    <p>
                        {data.customer.address}
                    </p>
                    <p>
                        {data.customer.phone}
                    </p>
                  
                </div>
            </div>
            <div className="flex flex-wrap justify-end gap-2 [&_button]:min-h-11 [&_button]:grow sm:[&_button]:grow-0">
                <OrderButtons status={data.status} order_id={data.id}/>
            </div>
        </Card>
    )
}
