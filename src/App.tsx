import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface OptionState {
  size1: string;
  color1: string;
  size2: string;
  color2: string;
}

function App() {
  const [expandedBox, setExpandedBox] = useState<number | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<number>(2);
  const [options, setOptions] = useState<OptionState>({
    size1: 'S',
    color1: 'Black',
    size2: 'S',
    color2: 'Colour'
  });

  const toggleBox = (boxNumber: number) => {
    setExpandedBox(expandedBox === boxNumber ? null : boxNumber);
    setSelectedUnit(boxNumber);
  };

  const updateOption = (field: keyof OptionState, value: string) => {
    setOptions({ ...options, [field]: value });
  };

  const boxes = [
    {
      id: 1,
      units: '1 Unit',
      discount: '10% Off',
      price: '$10.00 USD',
      originalPrice: '$24.00 USD',
      label: 'Standard Price'
    },
    {
      id: 2,
      units: '2 Unit',
      discount: '20% Off',
      price: '$18.00 USD',
      originalPrice: '$24.00 USD',
      label: 'MOST POPULAR',
      isPopular: true
    },
    {
      id: 3,
      units: '3 Unit',
      discount: '30% Off',
      price: '$24.00 USD',
      originalPrice: '$24.00 USD',
      label: ''
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-pink-500 to-red-400 p-6 text-center relative">
          <div className="absolute top-4 left-4 w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
            a
          </div>
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <img
              src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1"
              alt="User 1"
              className="w-8 h-8 rounded-full border-2 border-white"
            />
            <img
              src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1"
              alt="User 2"
              className="w-8 h-8 rounded-full border-2 border-white"
            />
            <span className="text-white font-semibold">8</span>
          </div>
          <h1 className="text-3xl font-bold text-white mt-4">YAY! It's BOGO</h1>
        </div>

        {/* Boxes Container */}
        <div className="p-6 space-y-4">
          {boxes.map((box) => (
            <div
              key={box.id}
              className={`border-2 rounded-xl transition-all duration-300 cursor-pointer ${
                selectedUnit === box.id
                  ? 'border-pink-400 shadow-lg'
                  : 'border-gray-200 hover:border-gray-300'
              } ${expandedBox === box.id ? 'bg-pink-50' : 'bg-white'}`}
              onClick={() => toggleBox(box.id)}
            >
              <div className="p-4 relative">
                {/* Popular Badge */}
                {box.isPopular && expandedBox === box.id && (
                  <div className="absolute -top-3 right-4 bg-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {box.label}
                  </div>
                )}

                {/* Radio Button and Unit Info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedUnit === box.id ? 'border-pink-500' : 'border-gray-300'
                    }`}>
                      {selectedUnit === box.id && (
                        <div className="w-3 h-3 rounded-full bg-pink-500"></div>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-gray-800">{box.units}</span>
                      <span className="bg-pink-500 text-white text-xs font-bold px-2 py-1 rounded">
                        {box.discount}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-lg text-gray-800">{box.price}</div>
                    <div className="text-xs text-gray-400 line-through">{box.originalPrice}</div>
                  </div>
                </div>

                {/* Label for non-popular items */}
                {!box.isPopular && box.label && (
                  <div className="text-xs text-gray-500 mt-1 ml-8">{box.label}</div>
                )}

                {/* Expanded Content */}
                {expandedBox === box.id && box.id === 2 && (
                  <div className="mt-4 pt-4 border-t border-pink-200 space-y-3">
                    {/* Size and Color Selectors - Row 1 */}
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-gray-700 w-8">#1</span>
                      <div className="flex-1">
                        <label className="block text-xs text-gray-500 mb-1">Size</label>
                        <select
                          value={options.size1}
                          onChange={(e) => updateOption('size1', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-pink-400"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <option>S</option>
                          <option>M</option>
                          <option>L</option>
                          <option>XL</option>
                        </select>
                      </div>
                      <div className="flex-1">
                        <label className="block text-xs text-gray-500 mb-1">Colour</label>
                        <select
                          value={options.color1}
                          onChange={(e) => updateOption('color1', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-pink-400"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <option>Black</option>
                          <option>White</option>
                          <option>Red</option>
                          <option>Blue</option>
                        </select>
                      </div>
                      <div className="flex gap-1">
                        <img
                          src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&dpr=1"
                          alt="Item 1"
                          className="w-6 h-6 rounded-full"
                        />
                        <img
                          src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&dpr=1"
                          alt="Item 2"
                          className="w-6 h-6 rounded-full"
                        />
                      </div>
                    </div>

                    {/* Size and Color Selectors - Row 2 */}
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-gray-700 w-8">#2</span>
                      <div className="flex-1">
                        <select
                          value={options.size2}
                          onChange={(e) => updateOption('size2', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-pink-400"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <option>S</option>
                          <option>M</option>
                          <option>L</option>
                          <option>XL</option>
                        </select>
                      </div>
                      <div className="flex-1">
                        <select
                          value={options.color2}
                          onChange={(e) => updateOption('color2', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-pink-400"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <option>Colour</option>
                          <option>Black</option>
                          <option>White</option>
                          <option>Red</option>
                          <option>Blue</option>
                        </select>
                      </div>
                      <div className="w-14"></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Footer */}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <span className="text-pink-500 font-semibold">Free Delivery</span>
              <span className="text-gray-800 font-bold">
                Total: {boxes.find(b => b.id === selectedUnit)?.price}
              </span>
            </div>
            <button className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2">
              <span className="text-xl">+</span>
              Add to Cart
            </button>
            <div className="text-center mt-3 text-xs text-gray-400">
              @ Powered by Pumper
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
