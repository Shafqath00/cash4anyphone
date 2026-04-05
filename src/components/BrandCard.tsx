import Link from "next/link";
import Image from "next/image";
import { type Brand, getDevicesByBrand } from "@/data/products";

export default function BrandCard({ brand }: { brand: Brand }) {
  const deviceCount = getDevicesByBrand(brand.slug).length;

  return (
    <Link
      href={`/sell/${brand.slug}`}
      className="group bg-white border border-gray-100 rounded-2xl p-5 card-hover flex flex-col items-center text-center"
    >
      <div className="h-14 flex items-center justify-center mb-3">
        <Image
          src={brand.logo}
          alt={brand.name}
          width={100}
          height={40}
          className="max-h-10 w-auto object-contain transition-opacity"
        />
      </div>
      <h3 className="font-semibold text-sm text-gray-700 group-hover:text-emerald-600 transition-colors">
        {brand.name}
      </h3>
      <p className="mt-0.5 text-xs text-gray-400">
        {deviceCount} device{deviceCount !== 1 ? "s" : ""}
      </p>
    </Link>
  );
}
