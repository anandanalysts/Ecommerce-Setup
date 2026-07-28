import React from 'react';
import useSWR from 'swr';

interface OrderConfirmationProps {
  sessionId: string;
  onContinueShopping: () => void;
  onPaymentVerified: () => void;
}

interface CheckoutStatus {
  paid: boolean;
  customerName: string | null;
  customerEmail: string | null;
}

const fetcher = async (url: string): Promise<CheckoutStatus> => {
  const response = await fetch(url);
  const data = await response.json();
  if (!response.ok) throw new Error(data?.error || 'Unable to verify this order.');
  return data;
};

const OrderConfirmation: React.FC<OrderConfirmationProps> = ({
  sessionId,
  onContinueShopping,
  onPaymentVerified,
}) => {
  const { data, error, isLoading, mutate } = useSWR<CheckoutStatus>(
    `/api/checkout-status?session_id=${encodeURIComponent(sessionId)}`,
    fetcher,
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
      onSuccess: (status) => {
        if (status.paid) onPaymentVerified();
      },
    },
  );

  return (
    <div className="min-h-screen bg-[#F5F2EB] px-6 py-24 flex items-center justify-center">
      <div className="w-full max-w-xl border border-[#D6D1C7] bg-[#EBE7DE] p-8 sm:p-12 text-center">
        {isLoading && (
          <>
            <p className="text-xs uppercase tracking-widest text-[#A8A29E] mb-4">Confirming payment</p>
            <h1 className="font-serif text-3xl text-[#2C2A26] mb-4">Verifying your order…</h1>
            <p className="text-sm text-[#5D5A53] leading-relaxed">Please keep this page open while we confirm your payment with Stripe.</p>
          </>
        )}

        {error && (
          <>
            <p className="text-xs uppercase tracking-widest text-[#B4462F] mb-4">Verification issue</p>
            <h1 className="font-serif text-3xl text-[#2C2A26] mb-4">We couldn&apos;t confirm your order</h1>
            <p role="alert" className="text-sm text-[#5D5A53] leading-relaxed mb-8">{error.message}</p>
            <button onClick={() => mutate()} className="w-full bg-[#2C2A26] text-[#F5F2EB] py-4 text-xs uppercase tracking-widest hover:bg-[#444] transition-colors">Try Again</button>
          </>
        )}

        {data && !data.paid && (
          <>
            <p className="text-xs uppercase tracking-widest text-[#B4462F] mb-4">Payment pending</p>
            <h1 className="font-serif text-3xl text-[#2C2A26] mb-4">Your payment is not complete</h1>
            <p className="text-sm text-[#5D5A53] leading-relaxed mb-8">No completed payment was found for this order. Your card has not been confirmed.</p>
            <button onClick={onContinueShopping} className="w-full border border-[#2C2A26] text-[#2C2A26] py-4 text-xs uppercase tracking-widest hover:bg-[#2C2A26] hover:text-[#F5F2EB] transition-colors">Return to Shop</button>
          </>
        )}

        {data?.paid && (
          <>
            <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#2C2A26] text-[#2C2A26]" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
              </svg>
            </div>
            <p className="text-xs uppercase tracking-widest text-[#A8A29E] mb-4">Payment confirmed</p>
            <h1 className="font-serif text-3xl text-[#2C2A26] mb-4">Thank you{data.customerName ? `, ${data.customerName}` : ''}</h1>
            <p className="text-sm text-[#5D5A53] leading-relaxed mb-8">
              Your pickup order is confirmed{data.customerEmail ? `, and a receipt has been sent to ${data.customerEmail}` : ''}. We&apos;ll have it ready for you.
            </p>
            <button onClick={onContinueShopping} className="w-full bg-[#2C2A26] text-[#F5F2EB] py-4 text-xs uppercase tracking-widest hover:bg-[#444] transition-colors">Continue Shopping</button>
          </>
        )}
      </div>
    </div>
  );
};

export default OrderConfirmation;
