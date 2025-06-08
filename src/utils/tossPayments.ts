import { CONFIG } from '@/services/config'
import {
    loadTossPayments,
    TossPaymentsSDK
} from '@tosspayments/tosspayments-sdk'

let tossPaymentsInstance: TossPaymentsSDK | null = null

export async function getTossPaymentsInstance() {
    if (!tossPaymentsInstance) {
        tossPaymentsInstance = await loadTossPayments(
            CONFIG.TOSS_PAYMENT_API_KEY as string
        )
    }
    return tossPaymentsInstance
}
