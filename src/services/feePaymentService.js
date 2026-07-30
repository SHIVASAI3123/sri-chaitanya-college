export const paymentModes = ['Cash', 'UPI', 'Bank Transfer', 'Cheque', 'Online']

export function createFeePaymentService(gateway) {
  return {
    async receive(payment) {
      if (!payment.studentId || Number(payment.amount) <= 0) throw new Error('Enter a valid student and payment amount.')
      if (gateway?.receive) return gateway.receive(payment)
      return { transactionId: `TXN-${crypto.randomUUID()}`, state: 'recorded', gateway: payment.mode === 'Online' ? 'provider-pending' : 'offline' }
    },
    async refund(transactionId) {
      if (gateway?.refund) return gateway.refund(transactionId)
      return { transactionId, state: 'provider-pending' }
    },
  }
}

export const feePaymentService = createFeePaymentService()

export function calculateLateFine(dueDate, asOfDate, ratePerDay) {
  const days = Math.max(0, Math.floor((new Date(asOfDate) - new Date(dueDate)) / 86400000))
  return { days, amount: days * Number(ratePerDay || 0) }
}
