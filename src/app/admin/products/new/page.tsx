import { readProductsJson } from "@/lib/adminData";
import ProductForm from "../ProductForm";

export default async function NewProductPage() {
  const { brands } = await readProductsJson();
  return <ProductForm brands={brands} mode="new" />;
}
