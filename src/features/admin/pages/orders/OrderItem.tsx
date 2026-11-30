import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { OrderProps } from "@/features/admin/types/Order";
import { OrderButtons } from "./ActionButton";
import { ShipmentDailog } from "./ShipmentDailog";
import { EditReceivedPayment } from "./EditReceivedPayment";


export function OrderItem ({status, item, data}:OrderProps){    

    
    return(
        <Card className="p-4 h-auto text-xs md:text-sm max-w-sm md:max-w-md">
            <div className="flex justify-between">
                    <Badge>
                        ORDER #{data.id}
                    </Badge>
                <p className="text-xs">{new Date(data.created_at).toLocaleString()}</p>
            </div>
            <div className="flex">
                <div className="w-1/2 flex justify-center">
                    <div className="w-1/2 h-1/2">
                        <img
                            src={item.inventory.image}
                                className="w-full rounded-sm object-fit"
                        />
                    </div>
                </div>
                <div className="w-1/2 text-right">
                    <Popover>
                        <PopoverTrigger asChild>
                            <p className="font-bold underline cursor-pointer">
                                Payment info  
                                {data.payment?.payment_method?"-"+data.payment?.payment_method?.toLocaleUpperCase():""}
                            </p>
                        </PopoverTrigger>
                        <PopoverContent>
                            <img
                                src={data?.payment?.payment_ss}
                            />
                        </PopoverContent>
                    </Popover>
                    <p>
                        Received: ₱{Number(data.payment?.received_amount ?? 0).toLocaleString()}
                    </p>
                    <p>
                        Balance: ₱{Math.abs(Number(data?.payment?.to_settle ?? data.total_price)).toLocaleString()}
                    </p>
                    {data?.shipment?.tracking && (
                      <p>
                        Tracking:
                        <span className="underline cursor-pointer ml-1" onClick={()=>
                            window.open("https://parcelsapp.com/en/tracking/"+data?.shipment?.tracking, 
                                'popupName', 'width=600,height=600,resizable=yes,scrollbars=yes,status=yes')
                        }>
                            {data?.shipment?.tracking}
                        </span>
                      </p>
                    )}
                    <ShipmentDailog order_id={data.id} shipment={data?.shipment} />
                    <EditReceivedPayment
                        order_id={data.id}
                        received_amount={data.payment?.received_amount ?? 0}
                    />
                   
                       
                    
                </div>
            </div>
            <div className="flex">
                <div className="w-1/2">
                    <p>
                        {item.inventory.name}
                    </p>
                    <p>
                        Size: {item.variation.size} us
                    </p>
                    <p>
                        Price: ₱{Math.abs(data.total_price).toLocaleString()}
                    </p>         
                </div>
                <div className="w-1/2 text-right">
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
            <div className="flex justify-end gap-3">
                <OrderButtons status={data.status} order_id={data.id}/>
            </div>
        </Card>
    )
}
