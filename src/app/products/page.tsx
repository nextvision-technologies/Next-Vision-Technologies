import { ProductsView } from "@/features/products/ProductsView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/products");

export default function ProductsPage() {
  return <ProductsView />;
}
