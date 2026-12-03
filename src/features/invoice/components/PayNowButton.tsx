import { toast } from "sonner"
import { Button } from "@/shared/components/ui/button"
import { INVOICE_ACTION } from "@/features/invoice/constants"
import type { PayNowButtonProps } from "@/features/invoice/types"

export function PayNowButton({ invoice }: PayNowButtonProps) {
  if (!invoice.availableActions.includes(INVOICE_ACTION.PAY_NOW)) return null

  return (
    <Button
      type="button"
      onClick={() => toast.warning("Payment cannot be processed because this is an educational demo application.")}
    >
      Pay Now
    </Button>
  )
}
