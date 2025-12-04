import {
  Button,
  Product,
  ProductLink,
  useRecommendedProducts,
} from "@shopify/shop-minis-react";
import { useState } from "react";

export function RecommendedProducts() {
  const { products, loading, error } = useRecommendedProducts();
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      const text = JSON.stringify(products, null, 2);
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        // Fallback for iOS and older browsers
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        textArea.remove();
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };
  return (
    <div className="flex flex-col gap-5">
      {loading && (
        <p className="text-sm text-gray-500 m-0">Loading recommendations...</p>
      )}

      {error && (
        <p className="text-sm text-red-600 m-0">Error: {error.message}</p>
      )}

      {products && products.length > 0 && (
        <div className="flex flex-col gap-3">
          {products.map((product: Product) => (
            <ProductLink key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* API Debug Info */}
      <details className="bg-gray-50 border border-gray-200 rounded-lg overflow-hidden">
        <summary className="list-none cursor-pointer px-4 py-3 text-sm font-medium text-black hover:bg-gray-100 transition-colors flex items-center justify-between">
          Hook Response Data
          <span className="text-xs text-gray-500">▼</span>
        </summary>
        <div className="px-4 pb-4">
          <div className="relative">
            <Button
              onClick={copyToClipboard}
              className={`absolute top-2 right-2 px-2 py-1 text-xs rounded transition-colors ${
                copied
                  ? "bg-green-500 text-white"
                  : "bg-blue-500 text-white hover:bg-blue-600"
              }`}
            >
              {copied ? "Copied!" : "Copy"}
            </Button>
          </div>
          <pre className="text-xs text-gray-500 overflow-auto m-0 font-mono leading-[1.5]">
            {JSON.stringify(products, null, 2)}
          </pre>
        </div>
      </details>
    </div>
  );
}
