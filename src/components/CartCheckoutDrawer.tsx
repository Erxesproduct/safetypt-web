'use client';

import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { EBarimtReceiptCard } from '@/components/EBarimtReceiptCard';
import { EBarimtSelector } from '@/components/EBarimtSelector';
import { ProductModal } from '@/components/ProductModal';
import { QPayPanel } from '@/components/QPayPanel';
import { useStore } from '@/context/StoreContext';
import {
  buildEBarimtReceipt,
  isValidMongolianTin,
  type EBarimtReceipt,
  type EBarimtSelection,
} from '@/lib/ebarimt';
import { formatMNT } from '@/lib/erxes';
import { createQPayInvoice, type QPayInvoice } from '@/lib/qpay';

type DrawerStep = 'cart' | 'checkout' | 'payment' | 'receipt';

export function CartCheckoutDrawer() {
  const {
    items,
    subtotalMnt,
    isCartOpen,
    closeCart,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart,
    selectedProduct,
    setSelectedProduct,
  } = useStore();

  const [step, setStep] = useState<DrawerStep>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [ebarimt, setEbarimt] = useState<EBarimtSelection>({
    type: 'individual',
    orgTin: '',
    orgName: '',
  });
  const [pendingOrderNumber, setPendingOrderNumber] = useState('');
  const [pendingInvoice, setPendingInvoice] = useState<QPayInvoice | null>(null);
  const [issuedReceipt, setIssuedReceipt] = useState<EBarimtReceipt | null>(null);
  const [formError, setFormError] = useState('');

  const handleProceedToPayment = () => {
    setFormError('');
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError('Нэр, утасны дугаар болон хүргэлтийн хаягаа оруулна уу.');
      return;
    }
    if (ebarimt.type === 'organization' && !isValidMongolianTin(ebarimt.orgTin)) {
      setFormError('Байгууллагын 7 оронтой ТТД-г зөв оруулна уу.');
      return;
    }

    const orderNum = `SPT-${Date.now().toString().slice(-6)}`;
    const invoice = createQPayInvoice({
      orderNumber: orderNum,
      amountMnt: subtotalMnt,
    });
    setPendingOrderNumber(orderNum);
    setPendingInvoice(invoice);
    setStep('payment');
  };

  const handleConfirmQPay = () => {
    if (!pendingInvoice) return;
    const receipt = buildEBarimtReceipt({
      orderNumber: pendingOrderNumber,
      selection: ebarimt,
      subtotalMnt,
      deliveryFeeMnt: 0,
    });
    setIssuedReceipt(receipt);
    clearCart();
    setStep('receipt');
  };

  return (
    <>
      <ProductModal
        key={selectedProduct?.id ?? 'closed'}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Сагс болон захиалга"
          onClick={closeCart}
        >
          <div
            className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div className="flex items-center gap-2">
                {(step === 'checkout' || step === 'payment') && (
                  <button
                    type="button"
                    onClick={() => setStep(step === 'payment' ? 'checkout' : 'cart')}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
                    aria-label="Буцах"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
                <h2 className="font-display text-base font-bold text-slate-950">
                  {step === 'cart' && 'Миний сагс'}
                  {step === 'checkout' && 'Захиалга & eBarimt'}
                  {step === 'payment' && 'QPay төлбөр'}
                  {step === 'receipt' && 'Захиалгын баримт'}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-950"
                aria-label="Хаах"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {step === 'cart' && (
                <>
                  {items.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-14 text-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                        <ShoppingBag className="h-7 w-7" />
                      </div>
                      <h3 className="mt-4 text-sm font-bold text-slate-950">
                        Таны сагс хоосон байна
                      </h3>
                      <p className="mt-1 max-w-xs text-xs text-slate-500">
                        Хамгаалах хэрэгсэл, ажлын хувцас болон гал унтраах багажаас сонгоорой.
                      </p>
                    </div>
                  ) : (
                    <ul className="space-y-3">
                      {items.map(({ product, quantity }) => (
                        <li
                          key={product.id}
                          className="flex gap-3 rounded-2xl border border-slate-200 p-3"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="h-12 w-12 shrink-0 rounded-lg bg-slate-50 object-contain p-1"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="line-clamp-2 text-xs font-semibold text-slate-950">
                              {product.name}
                            </div>
                            <div className="mt-1 text-xs font-bold text-orange-700">
                              {formatMNT(product.priceMnt)}
                            </div>

                            <div className="mt-2 flex items-center justify-between">
                              <div className="inline-flex items-center rounded-lg border border-slate-200">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(product.id, -1)}
                                  className="flex h-7 w-7 cursor-pointer items-center justify-center text-slate-600 hover:bg-slate-100"
                                  aria-label="Тоо хасах"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="px-2.5 text-xs font-semibold">
                                  {quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(product.id, 1)}
                                  className="flex h-7 w-7 cursor-pointer items-center justify-center text-slate-600 hover:bg-slate-100"
                                  aria-label="Тоо нэмэх"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>

                              <button
                                type="button"
                                onClick={() => removeItem(product.id)}
                                className="cursor-pointer text-slate-400 hover:text-rose-600"
                                aria-label="Устгах"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}

              {step === 'checkout' && (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-slate-200 p-4">
                    <h3 className="text-sm font-bold text-slate-950">Хүлээн авагч</h3>
                    <div className="mt-3 space-y-2.5">
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Таны нэр *"
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-orange-600"
                      />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Утасны дугаар (ж: 90094890) *"
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-orange-600"
                      />
                      <textarea
                        rows={2}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Дүүрэг, хороо, байр, тоот эсвэл байгууллагын хаяг *"
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-orange-600"
                      />
                    </div>
                  </div>

                  <EBarimtSelector value={ebarimt} onChange={setEbarimt} />

                  {formError && (
                    <div className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                      {formError}
                    </div>
                  )}
                </div>
              )}

              {step === 'payment' && pendingInvoice && (
                <div className="space-y-4">
                  <QPayPanel
                    invoice={pendingInvoice}
                    isPaid={false}
                    onConfirmPayment={handleConfirmQPay}
                  />
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-[11px] text-slate-600">
                    Төлбөр баталгаажмагц таны <strong>eBarimt</strong> цахим баримт автоматаар үүснэ.
                  </div>
                </div>
              )}

              {step === 'receipt' && issuedReceipt && (
                <div className="space-y-4">
                  <div className="rounded-2xl bg-slate-950 p-4 text-white">
                    <div className="flex items-center gap-2 text-orange-400">
                      <CheckCircle2 className="h-5 w-5" />
                      <span className="text-sm font-bold">Захиалга баталгаажлаа!</span>
                    </div>
                    <p className="mt-1 text-xs text-orange-200">
                      Захиалгын дугаар:{' '}
                      <strong className="font-mono text-white">{pendingOrderNumber}</strong>
                    </p>
                  </div>

                  <EBarimtReceiptCard receipt={issuedReceipt} />
                </div>
              )}
            </div>

            {step === 'cart' && items.length > 0 && (
              <div className="border-t border-slate-200 p-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Нийт дүн</span>
                  <span className="font-display text-lg font-extrabold text-slate-950">
                    {formatMNT(subtotalMnt)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="mt-3 w-full cursor-pointer rounded-xl bg-orange-600 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-700"
                >
                  Захиалга үргэлжлүүлэх
                </button>
              </div>
            )}

            {step === 'checkout' && (
              <div className="border-t border-slate-200 p-5">
                <button
                  type="button"
                  onClick={handleProceedToPayment}
                  className="w-full cursor-pointer rounded-xl bg-slate-950 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-600"
                >
                  QPay нэхэмжлэх үүсгэх · {formatMNT(subtotalMnt)}
                </button>
              </div>
            )}

            {step === 'receipt' && (
              <div className="border-t border-slate-200 p-5">
                <button
                  type="button"
                  onClick={() => {
                    setStep('cart');
                    closeCart();
                  }}
                  className="w-full cursor-pointer rounded-xl bg-slate-950 px-4 py-3 text-sm font-bold text-white hover:bg-orange-600"
                >
                  Дэлгүүр рүү буцах
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
