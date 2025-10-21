"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { Upload, Plus, Edit, X } from "lucide-react"
import { useState } from "react"

export default function AddProductPage() {
  const [activeTab, setActiveTab] = useState("general")
  const [status, setStatus] = useState("Published")
  const [discountType, setDiscountType] = useState("no-discount")
  const [quantityTab, setQuantityTab] = useState("on-shelf")
  const [variations, setVariations] = useState([{ type: "", value: "" }])

  const addVariation = () => {
    setVariations([...variations, { type: "", value: "" }])
  }

  const removeVariation = (index: number) => {
    setVariations(variations.filter((_, i) => i !== index))
  }

  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Product Form</h1>
            <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
              <span>Home</span>
              <span>›</span>
              <span>eCommerce</span>
              <span>›</span>
              <span className="text-blue-500">Catalog</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <select className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none">
              <option>Select Campaign</option>
              <option>Twitter Campaign</option>
              <option>Facebook Campaign</option>
              <option>Adword Campaign</option>
              <option>Carbon Campaign</option>
            </select>
            <button className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg">
              <Plus size={20} className="text-white" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Thumbnail */}
            <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
              <h3 className="text-sm font-semibold text-white mb-4">Thumbnail</h3>
              <div className="border-2 border-dashed border-gray-700 rounded-lg p-6 text-center hover:border-blue-500 transition-colors cursor-pointer mb-3 bg-gray-800/20">
                <div className="w-20 h-20 mx-auto mb-2 flex items-center justify-center bg-gray-700/30 rounded">
                  <Upload className="text-gray-500" size={32} />
                </div>
                <Edit className="mx-auto text-gray-500" size={16} />
              </div>
              <p className="text-xs text-gray-400">Set the product thumbnail image. Only *.png, *.jpg and *.jpeg image files are accepted</p>
            </div>

            {/* Status */}
            <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
              <h3 className="text-sm font-semibold text-white mb-3">Status</h3>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>Published</option>
                  <option>Scheduled</option>
                  <option>Unpublished</option>
                </select>
              </div>
              <p className="text-xs text-gray-400">Set the product status.</p>
            </div>

            {/* Product Details */}
            <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
              <h3 className="text-sm font-semibold text-white mb-4">Product Details</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-2">Categories</label>
                  <select className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2">
                    <option>Select an option</option>
                    <option>Electronics</option>
                    <option>Clothing</option>
                    <option>Footwear</option>
                  </select>
                  <p className="text-xs text-gray-400 mb-2">Add product to a category.</p>
                  <button className="flex items-center gap-1 text-xs text-blue-500 hover:text-blue-400">
                    <Plus size={14} />
                    Create new category
                  </button>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-2">Tags</label>
                  <input
                    type="text"
                    placeholder="Add tags to a product"
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Weekly Sales */}
            <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
              <h3 className="text-sm font-semibold text-white mb-3">Weekly Sales</h3>
              <p className="text-xs text-gray-400">No data available. Sales data will begin capturing once product has been published.</p>
            </div>

            {/* Product Template */}
            <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
              <h3 className="text-sm font-semibold text-white mb-3">Product Template</h3>
              <label className="block text-xs text-gray-400 mb-2">Select a product template</label>
              <select className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2">
                <option>Default template</option>
                <option>Electronics</option>
                <option>Fashion</option>
              </select>
              <p className="text-xs text-gray-400">Assign a template from your current theme to define how a single product is displayed.</p>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Tabs */}
            <div className="border-b border-gray-800">
              <div className="flex gap-4">
                <button
                  onClick={() => setActiveTab("general")}
                  className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === "general" ? "border-blue-500 text-blue-500" : "border-transparent text-gray-400 hover:text-white"
                  }`}
                >
                  General
                </button>
                <button
                  onClick={() => setActiveTab("advanced")}
                  className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === "advanced" ? "border-blue-500 text-blue-500" : "border-transparent text-gray-400 hover:text-white"
                  }`}
                >
                  Advanced
                </button>
              </div>
            </div>

            {/* General Tab */}
            {activeTab === "general" && (
              <div className="space-y-6">
                {/* General */}
                <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
                  <h3 className="text-base font-semibold text-white mb-4">General</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Product Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Product name"
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <p className="text-xs text-gray-400 mt-1">A product name is required and recommended to be unique.</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Description</label>
                      <div className="bg-gray-800 border border-gray-700 rounded-lg p-2">
                        <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-700">
                          <select className="px-2 py-1 bg-gray-700 rounded text-xs text-white">
                            <option>Normal</option>
                            <option>Heading 1</option>
                            <option>Heading 2</option>
                          </select>
                          <button className="p-1 hover:bg-gray-700 rounded text-gray-400 font-bold">B</button>
                          <button className="p-1 hover:bg-gray-700 rounded text-gray-400 italic">I</button>
                          <button className="p-1 hover:bg-gray-700 rounded text-gray-400 underline">U</button>
                          <button className="p-1 hover:bg-gray-700 rounded text-gray-400">&lt;/&gt;</button>
                        </div>
                        <textarea
                          rows={4}
                          placeholder="Type your text here..."
                          className="w-full bg-transparent text-white placeholder:text-gray-500 focus:outline-none resize-none"
                        />
                      </div>
                      <p className="text-xs text-gray-400 mt-1">Set a description to the product for better visibility.</p>
                    </div>
                  </div>
                </div>

                {/* Media */}
                <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
                  <h3 className="text-base font-semibold text-white mb-4">Media</h3>
                  <div className="border-2 border-dashed border-blue-500/50 bg-blue-500/5 rounded-lg p-12 text-center">
                    <Upload className="mx-auto mb-3 text-blue-500" size={40} />
                    <p className="text-sm text-white mb-1">Drop files here or click to upload.</p>
                    <p className="text-xs text-gray-400">Upload up to 10 files</p>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">Set the product media gallery.</p>
                </div>

                {/* Pricing */}
                <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
                  <h3 className="text-base font-semibold text-white mb-4">Pricing</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Base Price <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Product price"
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <p className="text-xs text-gray-400 mt-1">Set the product price.</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-3">Discount Type</label>
                      <div className="flex flex-wrap gap-3">
                        <label className="flex items-center gap-2 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg cursor-pointer hover:bg-gray-700 transition-colors">
                          <input
                            type="radio"
                            name="discount"
                            value="no-discount"
                            checked={discountType === "no-discount"}
                            onChange={(e) => setDiscountType(e.target.value)}
                            className="w-4 h-4 accent-blue-600"
                          />
                          <span className="text-sm text-white">No Discount</span>
                        </label>
                        <label className="flex items-center gap-2 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg cursor-pointer hover:bg-gray-700 transition-colors">
                          <input
                            type="radio"
                            name="discount"
                            value="percentage"
                            checked={discountType === "percentage"}
                            onChange={(e) => setDiscountType(e.target.value)}
                            className="w-4 h-4 accent-blue-600"
                          />
                          <span className="text-sm text-white">Percentage %</span>
                        </label>
                        <label className="flex items-center gap-2 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg cursor-pointer hover:bg-gray-700 transition-colors">
                          <input
                            type="radio"
                            name="discount"
                            value="fixed"
                            checked={discountType === "fixed"}
                            onChange={(e) => setDiscountType(e.target.value)}
                            className="w-4 h-4 accent-blue-600"
                          />
                          <span className="text-sm text-white">Fixed Price</span>
                        </label>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-white mb-2">
                          Tax Class <span className="text-red-500">*</span>
                        </label>
                        <select className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option>Select an option</option>
                          <option>Standard</option>
                          <option>Reduced</option>
                        </select>
                        <p className="text-xs text-gray-400 mt-1">Set the product tax class.</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-white mb-2">VAT Amount (%)</label>
                        <input
                          type="text"
                          className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <p className="text-xs text-gray-400 mt-1">Set the product VAT about.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Advanced Tab */}
            {activeTab === "advanced" && (
              <div className="space-y-6">
                {/* Inventory */}
                <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
                  <h3 className="text-base font-semibold text-white mb-4">Inventory</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-white mb-2">
                          SKU <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="SKU Number"
                          className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <p className="text-xs text-gray-400 mt-1">Enter the product SKU.</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-white mb-2">
                          Barcode <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="Barcode Number"
                          className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <p className="text-xs text-gray-400 mt-1">Enter the product barcode number.</p>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Quantity <span className="text-red-500">*</span>
                      </label>
                      <div className="flex gap-2 mb-2">
                        <button
                          onClick={() => setQuantityTab("on-shelf")}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                            quantityTab === "on-shelf" ? "bg-gray-700 text-white" : "bg-gray-800 text-gray-400 hover:text-white"
                          }`}
                        >
                          On shelf
                        </button>
                        <button
                          onClick={() => setQuantityTab("in-warehouse")}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                            quantityTab === "in-warehouse" ? "bg-gray-700 text-white" : "bg-gray-800 text-gray-400 hover:text-white"
                          }`}
                        >
                          In warehouse
                        </button>
                      </div>
                      <input
                        type="number"
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <p className="text-xs text-gray-400 mt-1">Enter the product quantity.</p>
                    </div>
                    <div>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 accent-blue-600" />
                        <span className="text-sm text-white">Yes</span>
                      </label>
                      <label className="block text-sm font-medium text-white mt-1">Allow Backorders</label>
                      <p className="text-xs text-gray-400 mt-1">Allow customers to purchase products that are out of stock.</p>
                    </div>
                  </div>
                </div>

                {/* Variations */}
                <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
                  <h3 className="text-base font-semibold text-white mb-4">Variations</h3>
                  <div className="space-y-3">
                    <label className="block text-sm text-white">Add Product Variations</label>
                    {variations.map((variation, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <select className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded text-sm text-white">
                          <option>Select a variation</option>
                          <option>Size</option>
                          <option>Color</option>
                          <option>Material</option>
                        </select>
                        <input
                          type="text"
                          placeholder="Variation"
                          className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded text-sm text-white placeholder:text-gray-500"
                        />
                        {variations.length > 1 && (
                          <button
                            onClick={() => removeVariation(index)}
                            className="p-2 hover:bg-red-500/20 text-red-500 rounded transition-colors"
                          >
                            <X size={18} />
                          </button>
                        )}
                      </div>
                    ))}
                    <button
                      onClick={addVariation}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
                    >
                      <Plus size={16} />
                      Add another variation
                    </button>
                  </div>
                </div>

                {/* Shipping */}
                <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
                  <h3 className="text-base font-semibold text-white mb-4">Shipping</h3>
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input type="checkbox" className="mt-0.5 w-4 h-4 accent-blue-600" />
                    <div>
                      <span className="text-sm text-white">This is a physical product</span>
                      <p className="text-xs text-gray-400 mt-1">Set if the product is a physical or digital item. Physical products may require shipping.</p>
                    </div>
                  </label>
                </div>

                {/* Meta Options */}
                <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
                  <h3 className="text-base font-semibold text-white mb-4">Meta Options</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Meta Tag Title</label>
                      <input
                        type="text"
                        placeholder="Meta tag name"
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <p className="text-xs text-gray-400 mt-1">Set a meta tag title. Recommended to be simple and precise keywords.</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Meta Tag Description</label>
                      <div className="bg-gray-800 border border-gray-700 rounded-lg p-2">
                        <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-700">
                          <select className="px-2 py-1 bg-gray-700 rounded text-xs text-white">
                            <option>Normal</option>
                            <option>Heading 1</option>
                          </select>
                          <button className="p-1 hover:bg-gray-700 rounded text-gray-400 font-bold">B</button>
                          <button className="p-1 hover:bg-gray-700 rounded text-gray-400 italic">I</button>
                          <button className="p-1 hover:bg-gray-700 rounded text-gray-400 underline">U</button>
                          <button className="p-1 hover:bg-gray-700 rounded text-gray-400">&lt;/&gt;</button>
                        </div>
                        <textarea
                          rows={2}
                          placeholder="Type your text here..."
                          className="w-full bg-transparent text-white placeholder:text-gray-500 focus:outline-none resize-none"
                        />
                      </div>
                      <p className="text-xs text-gray-400 mt-1">Set a meta tag description to the product for increased SEO ranking.</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Meta Tag Keywords</label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <p className="text-xs text-gray-400 mt-1">
                        Set a list of keywords that the product is related to. Separate the keywords by adding a comma , between each keyword.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3">
              <button className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors">
                Cancel
              </button>
              <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
