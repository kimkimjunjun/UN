export const formatCurrency = (amount: number | string) => {
    const numStr = String(amount).replace(/[^0-9.]/g, '')
    const [intPart, decimalPart] = numStr.split('.')
    const formatted = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    return decimalPart ? `${formatted}.${decimalPart}` : formatted
}
