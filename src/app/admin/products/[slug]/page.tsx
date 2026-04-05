import { readProductsJson } from "@/lib/adminData";
import { notFound } from "next/navigation";
import ProductForm from "../ProductForm";

type Props = { params: Promise<{ slug: string }> };

export default async function EditProductPage({ params }: Props) {
  const { slug } = await params;
  const { brands, devices } = await readProductsJson();
  const device = devices.find((d) => d.slug === slug);
  if (!device) notFound();
  return <ProductForm brands={brands} initial={device} mode="edit" />;
}
