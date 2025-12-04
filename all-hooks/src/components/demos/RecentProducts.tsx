import {
  Button,
  ProductLink,
  useRecentProducts,
} from "@shopify/shop-minis-react";
import { useState } from "react";

export function RecentProducts() {
  const { products, loading, error } = useRecentProducts();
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
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Recent Products</h3>
      {loading && <p className="text-blue-600">Loading recent products...</p>}
      {error && <p className="text-red-600">Error: {error.message}</p>}

      <div className="space-y-3">
        {products && products.length > 0 ? (
          products.map((product: any) => (
            <ProductLink key={product.id} product={product} />
          ))
        ) : (
          <p className="text-gray-500">No recent products yet</p>
        )}
      </div>

      <details className="bg-gray-50 border border-gray-200 rounded-lg">
        <summary className="cursor-pointer p-4 font-semibold text-gray-700 hover:bg-gray-100">
          🔧 Hook API Response
        </summary>
        <div className="p-4 pt-0">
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
          <pre className="text-sm text-gray-600 overflow-auto">
            {JSON.stringify(products, null, 2)}
          </pre>
        </div>
      </details>
    </div>
  );
}
