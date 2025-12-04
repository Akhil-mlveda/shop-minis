/* eslint-disable shop-minis/prefer-sdk-components */
import { useState } from "react";
import {
  ProductLink,
  useProductSearch,
  Button,
} from "@shopify/shop-minis-react";

export function ProductSearch() {
  // Query state
  const [queries, setQueries] = useState<string[]>(["personalized whiskey glasses"]);
  const [queryInput, setQueryInput] = useState("");
  // Filter states
  const [minPrice, setMinPrice] = useState<number>(10);
  const [maxPrice, setMaxPrice] = useState<number>(497.97);
  const [categories, setCategories] = useState<string[]>([]);
  const [categoryInput, setCategoryInput] = useState("");
  const [shopIds, setShopIds] = useState<string[]>([]);
  const [shopIdInput, setShopIdInput] = useState("");
  const [colors, setColors] = useState<string[]>([]);
  const [gender, setGender] = useState<string>("");
  const [minimumRating, setMinimumRating] = useState<number | undefined>();
  const [availableOnly, setAvailableOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>("PRICE_LOW_TO_HIGH");
  const [showFilters, setShowFilters] = useState(false);

  // Search parameters
  const [searchParams, setSearchParams] = useState<any>({
    query: "",
  });

  const { products, loading, error } = useProductSearch(searchParams);
  const [copied, setCopied] = useState(false);
  const copyToPayloadClipboard = async () => {
    try {
      const text = JSON.stringify(searchParams, null, 2);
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

  // Handler to add query
  const addQuery = () => {
    if (queryInput.trim() && !queries.includes(queryInput.trim())) {
      setQueries([...queries, queryInput.trim()]);
      setQueryInput("");
    }
  };

  // Handler to remove query
  const removeQuery = (query: string) => {
    setQueries(queries.filter((q) => q !== query));
  };

  // Handler to add category GID
  const addCategory = () => {
    if (categoryInput.trim() && !categories.includes(categoryInput.trim())) {
      setCategories([...categories, categoryInput.trim()]);
      setCategoryInput("");
    }
  };

  // Handler to remove category
  const removeCategory = (category: string) => {
    setCategories(categories.filter((c) => c !== category));
  };

  // Handler to add shop ID
  const addShopId = () => {
    if (shopIdInput.trim() && !shopIds.includes(shopIdInput.trim())) {
      setShopIds([...shopIds, shopIdInput.trim()]);
      setShopIdInput("");
    }
  };

  // Handler to remove shop ID
  const removeShopId = (shopId: string) => {
    setShopIds(shopIds.filter((id) => id !== shopId));
  };

  // Handler to toggle color selection
  const toggleColor = (color: string) => {
    if (colors.includes(color)) {
      setColors(colors.filter((c) => c !== color));
    } else {
      setColors([...colors, color]);
    }
  };

  // Main search handler
  const handleSearch = () => {
    // Build filters object
    const filters: any = {};

    if (minPrice > 0 || maxPrice > 0) {
      filters.price = {
        min: minPrice,
        max: maxPrice,
      };
    }

    if (categories.length > 0) {
      filters.category = categories;
    }

    if (shopIds.length > 0) {
      filters.includeShopIds = shopIds;
    }

    if (colors.length > 0) {
      filters.color = colors;
    }

    if (gender) {
      filters.gender = gender;
    }

    if (minimumRating) {
      filters.minimumRating = minimumRating;
    }

    if (availableOnly) {
      filters.available = true;
    }

    // Build search params
    // Use first query from array, or default to "shirt"
    const params: any = {
      query: queries.length > 0 ? queries[0] : "",
      first: 250,
    };

    if (Object.keys(filters).length > 0) {
      params.filters = filters;
    }

    if (sortBy) {
      params.sortBy = sortBy;
    }

    setSearchParams(params);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Product Search</h3>

      {/* Toggle Filters Button */}
      <div className="flex justify-end">
        <Button
          onClick={() => setShowFilters(!showFilters)}
          variant="default"
          className="bg-gray-600 hover:bg-gray-700"
        >
          {showFilters ? "Hide Filters" : "Show Filters"}
        </Button>
      </div>

      {/* Filters Section (Collapsible) */}
      {showFilters && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-4">
          <h4 className="font-semibold text-gray-700">Advanced Filters</h4>

          {/* Query Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Search Queries
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addQuery()}
                placeholder="Enter search query..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={queries.length > 0}
              />
              <Button onClick={addQuery} variant="default">
                Add
              </Button>
            </div>
            {queries.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {queries.map((query, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 text-purple-800 rounded text-sm"
                  >
                    {query}
                    <button
                      onClick={() => removeQuery(query)}
                      className="text-purple-600 hover:text-purple-800 font-bold"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Price Range */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Min Price ($)
              </label>
              <input
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Max Price ($)
              </label>
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="0"
              />
            </div>
          </div>

          {/* Category GIDs */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category GIDs (e.g., gid://shopify/TaxonomyCategory/el)
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={categoryInput}
                onChange={(e) => setCategoryInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addCategory()}
                placeholder="Enter category GID..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Button onClick={addCategory} variant="default">
                Add
              </Button>
            </div>
            {categories.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {categories.map((category, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm"
                  >
                    {category}
                    <button
                      onClick={() => removeCategory(category)}
                      className="text-blue-600 hover:text-blue-800 font-bold"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Shop IDs */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Shop IDs (optional)
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={shopIdInput}
                onChange={(e) => setShopIdInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addShopId()}
                placeholder="Enter shop ID..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Button onClick={addShopId} variant="default">
                Add
              </Button>
            </div>
            {shopIds.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {shopIds.map((shopId, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 rounded text-sm"
                  >
                    {shopId}
                    <button
                      onClick={() => removeShopId(shopId)}
                      className="text-green-600 hover:text-green-800 font-bold"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Colors */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Colors
            </label>
            <div className="flex flex-wrap gap-2">
              {["RED", "BLUE", "BLACK", "WHITE", "GREEN", "YELLOW", "ORANGE", "PURPLE", "PINK", "BROWN", "GRAY"].map(
                (color) => (
                  <button
                    key={color}
                    onClick={() => toggleColor(color)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      colors.includes(color)
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    {color}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Gender */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Gender
            </label>
            <div className="flex gap-2">
              {["MALE", "FEMALE", "NEUTRAL", ""].map((g) => (
                <button
                  key={g || "any"}
                  onClick={() => setGender(g)}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                    gender === g
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {g || "Any"}
                </button>
              ))}
            </div>
          </div>

          {/* Minimum Rating */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Minimum Rating
            </label>
            <input
              type="number"
              value={minimumRating || ""}
              onChange={(e) =>
                setMinimumRating(e.target.value ? Number(e.target.value) : undefined)
              }
              placeholder="e.g., 4.0"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="0"
              max="5"
              step="0.1"
            />
          </div>

          {/* Available Only */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="availableOnly"
              checked={availableOnly}
              onChange={(e) => setAvailableOnly(e.target.checked)}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label htmlFor="availableOnly" className="text-sm font-medium text-gray-700">
              Show only available products (in stock)
            </label>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Default (Relevance)</option>
              <option value="RELEVANCE">Relevance</option>
              <option value="MOST_RECENT">Most Recent</option>
              <option value="PRICE_LOW_TO_HIGH">Price: Low to High</option>
              <option value="PRICE_HIGH_TO_LOW">Price: High to Low</option>
            </select>
          </div>

          {/* Submit Button */}
          <Button onClick={handleSearch} variant="default" className="w-full">
            Search Products
          </Button>
        </div>
      )}

      {/* Search Results */}
      {loading && (
        <p className="text-blue-600">Searching for products...</p>
      )}
      {error && <p className="text-red-600">Error: {error.message}</p>}

      <div className="space-y-3">
        {products && products.length > 0 ? (
          <>
            <p className="text-sm text-gray-600">
              {products.length} results found
            </p>
            {products.slice(0, products.length).map((product: any) => (
              <ProductLink key={product.id} product={product} />
            ))}
          </>
        ) : (
          !loading && (
            <p className="text-gray-500">
              No products found. Try adjusting your search or filters.
            </p>
          )
        )}
      </div>

      {/* API Response Debug */}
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
        <div className="p-4 pt-0">
          <div className="relative">
            <Button
              onClick={copyToPayloadClipboard}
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
            {JSON.stringify(searchParams, null, 2)}
          </pre>
        </div>
      </details>
    </div>
  );
}
