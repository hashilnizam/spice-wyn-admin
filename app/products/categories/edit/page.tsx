"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { Upload, Edit, Plus, X } from "lucide-react"
import { useState } from "react"

export default function EditCategoryPage() {
  const [assignmentMethod, setAssignmentMethod] = useState("automatic")
  const [status, setStatus] = useState("Published")
  const [conditions, setConditions] = useState([
    { field: "Product Tag", operator: "is equal to", value: "" }
  ])

  const addCondition = () => {
    setConditions([...conditions, { field: "Product Title", operator: "is equal to", value: "" }])
  }

  const removeCondition = (index: number) => {
    setConditions(conditions.filter((_, i) => i !== index))
  }

  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Edit Category</h1>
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
            <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
              <h3 className="text-sm font-semibold text-white mb-4">Thumbnail</h3>
              <div className="border-2 border-dashed border-gray-700 rounded-lg p-6 text-center hover:border-blue-500 transition-colors cursor-pointer mb-3 bg-gray-800/30">
                <div className="w-32 h-32 mx-auto mb-2 flex items-center justify-center">
                  <span className="text-6xl">👟</span>
                </div>
                <Edit className="mx-auto text-gray-500" size={16} />
              </div>
              <p className="text-xs text-gray-400">Set the category thumbnail image. Only *.png, *.jpg and *.jpeg image files are accepted</p>
            </div>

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
              <p className="text-xs text-gray-400">Set the category status.</p>
            </div>

            <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
              <h3 className="text-sm font-semibold text-white mb-3">Store Template</h3>
              <select className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3">
                <option>Select a store template</option>
                <option>Default template</option>
                <option>Electronics</option>
                <option>Office stationary</option>
                <option>Fashion</option>
              </select>
              <p className="text-xs text-gray-400">Assign a template from your current theme to define how the category products are displayed.</p>
            </div>
          </div>

          {/* Main Form */}
          <div className="lg:col-span-3 space-y-6">
            {/* General */}
            <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
              <h3 className="text-base font-semibold text-white mb-4">General</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Category Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    defaultValue="Footwear"
                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-xs text-gray-400 mt-1">A category name is required and recommended to be unique.</p>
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
                      <button className="p-1 hover:bg-gray-700 rounded text-gray-400">B</button>
                      <button className="p-1 hover:bg-gray-700 rounded text-gray-400 italic">I</button>
                      <button className="p-1 hover:bg-gray-700 rounded text-gray-400 underline">U</button>
                      <button className="p-1 hover:bg-gray-700 rounded text-gray-400">&lt;/&gt;</button>
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Type your text here..."
                      className="w-full bg-transparent text-white placeholder:text-gray-500 focus:outline-none resize-none"
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Set a description to the category for better visibility.</p>
                </div>
              </div>
            </div>

            {/* Meta Options */}
            <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
              <h3 className="text-base font-semibold text-white mb-4">Meta Options</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Meta Tag Title</label>
                  <input
                    type="text"
                    placeholder="Meta title"
                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-xs text-gray-400 mt-1">Set a meta tag title. Recommended to be simple and precise keywords.</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Meta Tag Description</label>
                  <textarea
                    rows={2}
                    placeholder="Meta description"
                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                  <p className="text-xs text-gray-400 mt-1">Set a meta tag description to the category for increased SEO ranking.</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Meta Tag Keywords</label>
                  <input
                    type="text"
                    placeholder="keyword1, keyword2, keyword3"
                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    Set a list of keywords that the category is related to. Separate the keywords by adding a comma , between each keyword.
                  </p>
                </div>
              </div>
            </div>

            {/* Automation */}
            <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
              <h3 className="text-base font-semibold text-white mb-4">Automation</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-white mb-3">Product assignment method</label>
                  <div className="space-y-3">
                    <label className="flex items-start gap-3 cursor-pointer p-3 border border-gray-700 rounded-lg hover:bg-gray-800/30">
                      <input
                        type="radio"
                        name="assignment"
                        value="manual"
                        checked={assignmentMethod === "manual"}
                        onChange={() => setAssignmentMethod("manual")}
                        className="mt-0.5 w-4 h-4 accent-blue-600"
                      />
                      <div>
                        <div className="text-sm font-medium text-white">Manual</div>
                        <p className="text-xs text-gray-400 mt-1">
                          Add products to this category one by one by manually selecting this category during product creation or update.
                        </p>
                      </div>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer p-3 border border-blue-600 rounded-lg bg-blue-600/10">
                      <input
                        type="radio"
                        name="assignment"
                        value="automatic"
                        checked={assignmentMethod === "automatic"}
                        onChange={() => setAssignmentMethod("automatic")}
                        className="mt-0.5 w-4 h-4 accent-blue-600"
                      />
                      <div>
                        <div className="text-sm font-medium text-white">Automatic</div>
                        <p className="text-xs text-gray-400 mt-1">
                          Products matched with the following conditions will be automatically assigned to this category.
                        </p>
                      </div>
                    </label>
                  </div>
                </div>

                {assignmentMethod === "automatic" && (
                  <div className="space-y-3 p-4 bg-gray-800/30 rounded-lg">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Conditions</label>
                      <p className="text-xs text-gray-400 mb-2">Products must match:</p>
                      <div className="flex gap-3 mb-4">
                        <label className="flex items-center gap-2">
                          <input type="radio" name="condition" className="w-4 h-4 accent-blue-600" defaultChecked />
                          <span className="text-xs text-white">All conditions</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="radio" name="condition" className="w-4 h-4 accent-blue-600" />
                          <span className="text-xs text-white">Any conditions</span>
                        </label>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {conditions.map((condition, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <select className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded text-sm text-white">
                            <option>Product Title</option>
                            <option selected={condition.field === "Product Tag"}>Product Tag</option>
                            <option>Product Price</option>
                          </select>
                          <select className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded text-sm text-white">
                            <option selected={condition.operator === "is equal to"}>is equal to</option>
                            <option>is not equal to</option>
                            <option>is greater than</option>
                            <option>is less than</option>
                            <option>starts with</option>
                            <option>ends with</option>
                          </select>
                          <input
                            type="text"
                            placeholder="Value"
                            className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded text-sm text-white placeholder:text-gray-500"
                          />
                          {conditions.length > 1 && (
                            <button
                              onClick={() => removeCondition(index)}
                              className="p-2 hover:bg-red-500/20 text-red-500 rounded transition-colors"
                            >
                              <X size={18} />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={addCondition}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
                    >
                      <Plus size={16} />
                      Add another condition
                    </button>
                  </div>
                )}
              </div>
            </div>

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
