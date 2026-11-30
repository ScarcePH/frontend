import { GetOrder } from "@/api"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useQuery } from "@tanstack/react-query"
import { useNavigate } from "react-router"
import { OrderItem } from "./OrderItem"
import type { OrderObj, PresetDdateFilter } from "@/features/admin/types/Order"
import DateFilter from "../../component/DateFilter"
import { Skeleton } from "@/components/ui/skeleton"
import { useCallback, useState } from "react"
import { format } from "date-fns"
import AddOrder from "../../component/order/AddOrder"


export default function OrderPage() {
    const queryString = window.location.search;
    const params = new URLSearchParams(queryString);
    const status = params.get("status") ?? "pending";
    const rangeParam = params.get("range") as PresetDdateFilter ?? "this_week"
    const [range, setRange] = useState<{from: string, to: string }>({from: "",to: ""})

    const navigate = useNavigate();
    const handleDateChange = useCallback((val: { from: Date; to: Date }) => {
        setRange({
            from: format(val.from, "yyyy-MM-dd"),
            to: format(val.to, "yyyy-MM-dd"),
        })
    }, [])

    const handleTabs = (e:string) => {
        navigate("/admin/orders?status="+e)
    }
  

    const HandleGetOrder = async () => {
        return await GetOrder(status, range.from, range.to)
    }

    const {
        data,
        isLoading,
    } = useQuery({
        queryKey: ["get-order", status, range.from, range.to],
        enabled: !!range.from && !!range.to,
        queryFn:HandleGetOrder
    });
   

        console.log('data',data);
        
 
    return (
        <div className="flex h-full min-h-0 flex-col p-3 sm:p-5">
            <Tabs 
                value={status} 
                onValueChange={handleTabs}
                className="min-h-0 flex-1"
            >   
                <div className="sticky top-0 z-10 -mx-3 mb-2 space-y-3 bg-background/95 px-3 py-2 backdrop-blur-lg sm:-mx-5 sm:px-5">
                    <div className="-mx-3 overflow-x-auto px-3 sm:mx-0 sm:overflow-visible sm:px-0">
                        <TabsList className="h-11 w-max min-w-max gap-1">
                            <TabsTrigger value="all" className="min-h-10 px-3 text-xs sm:text-sm">
                                All
                            </TabsTrigger>
                            <TabsTrigger value="pending" className="min-h-10 px-3 text-xs sm:text-sm">
                                Pending
                            </TabsTrigger>
                            <TabsTrigger value="confirmed" className="min-h-10 px-3 text-xs sm:text-sm">
                                Confirmed
                            </TabsTrigger>
                            <TabsTrigger value="to_ship" className="min-h-10 px-3 text-xs sm:text-sm">
                                To ship
                            </TabsTrigger>
                            <TabsTrigger value="shipped" className="min-h-10 px-3 text-xs sm:text-sm">
                                Shipped
                            </TabsTrigger>
                            <TabsTrigger value="completed" className="min-h-10 px-3 text-xs sm:text-sm">
                                Completed
                            </TabsTrigger>
                            <TabsTrigger value="cancelled" className="min-h-10 px-3 text-xs sm:text-sm">
                                Cancelled
                            </TabsTrigger>
                        </TabsList>
                    </div>
                    <div className="flex items-center gap-2">
                        <DateFilter
                            onChange={handleDateChange}
                            defaultPreset={rangeParam}
                        />
                        <AddOrder/>
                    </div>
                </div>
                <TabsContent value={status}>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
                        {isLoading ? (
                        <Skeleton className="h-[220px] w-full rounded-xl" />
                        ) : (
                        data?.length?
                        data?.map((order: OrderObj) => (
                            order?.items?.map((item, key)=>
                                <OrderItem key={key} item={item}  data={order} status={order.status}/>
                            )
                            
                        ))
                        :
                        <p className="col-span-full py-8 text-center text-base text-muted-foreground">
                            No orders found.
                        </p>

                        )}
                    </div>
                </TabsContent>
            
            </Tabs>

        </div>
    )
}
