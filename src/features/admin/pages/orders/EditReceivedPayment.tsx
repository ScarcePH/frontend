import { UpdateReceivedPayment } from "@/api"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { type FormEvent, useState } from "react"
import { toast } from "sonner"

type EditReceivedPaymentProps = {
  order_id: number
  received_amount: number
}

export function EditReceivedPayment({ order_id, received_amount }: EditReceivedPaymentProps) {
  const queryClient = useQueryClient()
  const [open, setOpen] = useState(false)
  const [amount, setAmount] = useState(String(received_amount))

  const updatePaymentMutation = useMutation({
    mutationFn: UpdateReceivedPayment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-order"] })
      toast.success("Received payment updated")
      setOpen(false)
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : "Failed to update received payment")
    },
  })

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const receivedAmount = Number(amount)
    if (!Number.isFinite(receivedAmount) || receivedAmount < 0) return

    updatePaymentMutation.mutate({
      order_id,
      received_amount: receivedAmount,
    })
  }

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) setAmount(String(received_amount))
    setOpen(nextOpen)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="xs" className="mt-2" variant="outline">
          Edit received payment
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[420px]">
        <DialogHeader>
          <DialogTitle>Edit received payment</DialogTitle>
          <DialogDescription>Update the amount received for this order.</DialogDescription>
        </DialogHeader>

        <form className="space-y-3" onSubmit={handleSubmit}>
          <div className="space-y-1">
            <Label htmlFor={`received-payment-${order_id}`}>Amount received (₱)</Label>
            <Input
              id={`received-payment-${order_id}`}
              type="number"
              min="0"
              step="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              required
            />
          </div>
          <DialogFooter className="pt-2">
            <Button type="submit" size="sm" disabled={updatePaymentMutation.isPending || amount === ""}>
              {updatePaymentMutation.isPending ? "Saving..." : "Save payment"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
