import {
  Button,
  Card,
  CardContent,
  useRecommendedShops,
} from "@shopify/shop-minis-react";
import { useState } from "react";

export function RecommendedShops() {
  const { shops, loading, error } = useRecommendedShops();
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      const text = JSON.stringify(shops, null, 2);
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
      <h3 className="text-lg font-semibold">Recommended Shops</h3>
      {loading && <p className="text-blue-600">Loading shops...</p>}
      {error && <p className="text-red-600">Error: {error.message}</p>}

      <div className="space-y-3">
        {(shops && shops.length > 0 ? shops : []).map((shop: any) => (
          <Card key={shop.id} className="shadow-sm">
            <CardContent className="p-4">
              <h4 className="font-semibold">{shop.name}</h4>
              <p className="text-sm text-gray-600">{shop.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="bg-gray-100 p-4 rounded-lg">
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
        <p className="text-sm font-semibold mb-2">Hook API:</p>
        <pre className="text-sm">{JSON.stringify(shops, null, 2)}</pre>
      </div>
    </div>
  );
}
