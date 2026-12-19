'use client';

import { useState } from 'react';
import { calculateCosting, type CostingInput } from '@/lib/costing';

type CurrencyField =
  | 'productionPrice'
  | 'boxCost'
  | 'plasticCost'
  | 'sellingPrice'
  | 'sellerShippingPerPair';
type NumericField = Exclude<keyof CostingInput, 'unit' | CurrencyField>;
type CostingFormState = {
  unit: CostingInput['unit'];
  quantity: string;
  platformFeePercent: string;
  productionPrice: number | '';
  boxCost: number | '';
  plasticCost: number | '';
  sellingPrice: number | '';
  sellerShippingPerPair: number | '';
};
type FormField =
  | { name: CurrencyField; label: string; kind: 'currency' }
  | { name: NumericField; label: string; kind: 'number' };

const initialFormState: CostingFormState = {
  unit: 'kodi',
  quantity: '5',
  productionPrice: 2000000,
  boxCost: 2000000,
  plasticCost: 1000000,
  sellingPrice: 200000,
  platformFeePercent: '10',
  sellerShippingPerPair: 8000,
};

const formFields: FormField[] = [
  { name: 'quantity', label: 'Quantity', kind: 'number' },
  { name: 'productionPrice', label: 'Production price per kodi (Rp)', kind: 'currency' },
  { name: 'boxCost', label: 'Box cost, whole batch (Rp)', kind: 'currency' },
  { name: 'plasticCost', label: 'Plastic cost, whole batch (Rp)', kind: 'currency' },
  { name: 'sellingPrice', label: 'Selling price per pair (Rp)', kind: 'currency' },
  { name: 'platformFeePercent', label: 'Marketplace fee (% of selling price)', kind: 'number' },
  { name: 'sellerShippingPerPair', label: 'Shipping paid by seller per pair (Rp)', kind: 'currency' },
];

const currencyFormatter = new Intl.NumberFormat('id-ID', {
  maximumFractionDigits: 2,
});
const inputNumberFormatter = new Intl.NumberFormat('id-ID', {
  maximumFractionDigits: 0,
});

function parseNumber(value: string) {
  if (value.trim() === '') {
    return 0;
  }

  const parsedValue = Number(value);
  return Number.isFinite(parsedValue) ? parsedValue : 0;
}

function formatCurrency(value: number) {
  return `Rp ${currencyFormatter.format(value)}`;
}

function formatPercentage(value: number) {
  return `${value.toFixed(1)}%`;
}

export default function CostingPage() {
  const [form, setForm] = useState<CostingFormState>(initialFormState);
  const input: CostingInput = {
    unit: form.unit,
    quantity: parseNumber(form.quantity),
    productionPrice: form.productionPrice === '' ? 0 : form.productionPrice,
    boxCost: form.boxCost === '' ? 0 : form.boxCost,
    plasticCost: form.plasticCost === '' ? 0 : form.plasticCost,
    sellingPrice: form.sellingPrice === '' ? 0 : form.sellingPrice,
    platformFeePercent: parseNumber(form.platformFeePercent),
    sellerShippingPerPair:
      form.sellerShippingPerPair === '' ? 0 : form.sellerShippingPerPair,
  };
  const result = calculateCosting(input);
  const profitCards = [
    { title: 'Direct sale', values: result.direct },
    { title: 'Marketplace', values: result.marketplace },
  ];

  return (
    <div className="bg-slate-950 text-white">
      <main>
        <section className="min-h-screen px-4 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-5xl space-y-12">
            <div className="max-w-3xl">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-indigo-400">
                BUSINESS TOOL
              </p>
              <h1 className="mb-6 text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
                Shoe Costing Calculator
              </h1>
              <p className="text-lg leading-relaxed text-slate-400">
                A small tool built from years of producing shoes in batches. Enter your batch cost and see your real profit, direct or through a marketplace.
              </p>
            </div>

            <form
              onSubmit={(event) => event.preventDefault()}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
            >
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="unit" className="mb-2 block text-sm font-medium text-slate-300">
                    Unit
                  </label>
                  <select
                    id="unit"
                    value={form.unit}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        unit: event.target.value === 'pasang' ? 'pasang' : 'kodi',
                      }))
                    }
                    className="w-full rounded-xl border border-slate-700 bg-slate-950/60 px-4 py-3 text-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="kodi">Kodi (20 pairs)</option>
                    <option value="pasang">Pairs</option>
                  </select>
                </div>

                {formFields.map((field) => {
                  const label =
                    field.name === 'productionPrice' && form.unit === 'pasang'
                      ? 'Production price per pair (Rp)'
                      : field.label;
                  let value: string;
                  if (field.kind === 'currency') {
                    const fieldValue = form[field.name];
                    value =
                      fieldValue === '' ? '' : inputNumberFormatter.format(fieldValue);
                  } else {
                    value = form[field.name];
                  }

                  return (
                    <div key={field.name}>
                      <label htmlFor={field.name} className="mb-2 block text-sm font-medium text-slate-300">
                        {label}
                      </label>
                      <input
                        id={field.name}
                        type={field.kind === 'currency' ? 'text' : 'number'}
                        inputMode={field.kind === 'currency' ? 'numeric' : undefined}
                        step="any"
                        value={value}
                        onChange={(event) =>
                          field.kind === 'currency'
                            ? setForm((current) => {
                                const digits = event.target.value.replace(/\D/g, '');
                                return {
                                  ...current,
                                  [field.name]: digits === '' ? '' : Number(digits),
                                };
                              })
                            : setForm((current) => ({
                                ...current,
                                [field.name]: event.target.value,
                              }))
                        }
                        className="w-full rounded-xl border border-slate-700 bg-slate-950/60 px-4 py-3 text-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  );
                })}
              </div>
              <p className="mt-6 text-sm text-slate-400">
                Example values. Replace them with your own.
              </p>
            </form>

            <section aria-label="Costing results" className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
                  <p className="text-sm text-slate-400">Pairs</p>
                  <p className="mt-2 text-xl font-semibold text-white">
                    {currencyFormatter.format(result.pairs)}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
                  <p className="text-sm text-slate-400">Total cost</p>
                  <p className="mt-2 text-xl font-semibold text-white">
                    {formatCurrency(result.totalCost)}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
                  <p className="text-sm text-slate-400">Cost per pair</p>
                  <p className="mt-2 text-xl font-semibold text-white">
                    {formatCurrency(result.costPerPair)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {profitCards.map((card) => {
                  const metrics = [
                    { label: 'Profit per pair', value: card.values.profitPerPair, formatted: formatCurrency(card.values.profitPerPair) },
                    { label: 'Total profit', value: card.values.profitTotal, formatted: formatCurrency(card.values.profitTotal) },
                    { label: 'Margin on cost', value: card.values.marginOnCostPercent, formatted: formatPercentage(card.values.marginOnCostPercent) },
                    { label: 'Margin on price', value: card.values.marginOnPricePercent, formatted: formatPercentage(card.values.marginOnPricePercent) },
                  ];

                  return (
                    <article
                      key={card.title}
                      className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
                    >
                      <h2 className="text-2xl font-semibold text-white">
                        {card.title}
                      </h2>
                      <dl className="mt-6 space-y-4 [&>div:nth-child(-n+2)]:rounded-xl [&>div:nth-child(-n+2)]:bg-indigo-950/60 [&>div:nth-child(-n+2)]:px-4 [&>div:nth-child(-n+2)]:py-3 [&>div:nth-child(-n+2)]:text-lg [&>div:nth-child(-n+2)]:font-semibold">
                        {metrics.map((metric) => (
                          <div key={metric.label} className="flex items-center justify-between gap-4">
                            <dt className="text-sm text-slate-400">{metric.label}</dt>
                            <dd
                              className={`text-right font-semibold ${
                                metric.value < 0 ? 'text-rose-400' : 'text-white'
                              }`}
                            >
                              {metric.formatted}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </article>
                  );
                })}
              </div>
            </section>
          </div>
        </section>
      </main>
    </div>
  );
}