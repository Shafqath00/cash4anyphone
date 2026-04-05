import { readProductsJson } from "@/lib/adminData";
import ProductsTable from "./ProductsTable";

export default async function AdminProductsPage() {
  const { devices, brands } = await readProductsJson();
  return <ProductsTable initialDevices={devices} brands={brands} />;
}
