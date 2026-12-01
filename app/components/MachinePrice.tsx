import { CURRENCIES, formatPrice, type Currency } from "../lib/currency";

export default function MachinePrice({ price, currency }: {
  price: number;
  currency: Currency;
}) {
  return (
    <div>
      <p className="font-display text-4xl font-extrabold leading-none text-white">
        {formatPrice(price, currency)}
        <span className="ml-2 align-middle text-base font-bold text-white/70">
          {CURRENCIES[currency].label}
        </span>
      </p>
    </div>
  );
}
