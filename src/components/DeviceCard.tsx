import Link from "next/link";
import { type DeviceModel, getMaxPrice } from "@/data/products";
import DeviceImage from "./DeviceImage";

export default function DeviceCard({ device }: { device: DeviceModel }) {
  return (
    <Link
      href={`/sell/${device.brand}/${device.slug}`}
      className="group bg-white border border-gray-100 rounded-2xl p-4 card-hover flex flex-col items-center text-center"
    >
      {/* Image container — relative so DeviceImage fill works correctly */}
      <div className="w-full aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl relative mb-3 overflow-hidden">
        <DeviceImage
          slug={device.slug}
          name={device.name}
          category={device.category}
          imageOverride={device.image?.startsWith("/") ? undefined : device.image}
          size="fill"
          className="group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <h3 className="text-sm font-bold text-gray-900 group-hover:text-emerald-600 transition-colors line-clamp-2">
        {device.name}
      </h3>
      <p className="mt-1 text-xs text-gray-400 capitalize">
        {device.variants.length} variant{device.variants.length > 1 ? "s" : ""}
      </p>
      <div className="mt-2">
        <span className="px-3 py-1.5 bg-emerald-50 rounded-lg text-sm font-extrabold text-emerald-600">
          Up to &pound;{getMaxPrice(device)}
        </span>
      </div>
    </Link>
  );
}
