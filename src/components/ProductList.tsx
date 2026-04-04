import { Plus, Trash2 } from 'lucide-react';
import { Product } from '../types';

interface ProductListProps {
  products: Product[];
  onChange: (products: Product[]) => void;
  taxRate: number;
  onTaxRateChange: (rate: number) => void;
  currency: string;
}

export default function ProductList({ products, onChange, taxRate, onTaxRateChange, currency }: ProductListProps) {
  const addProduct = () => {
    const newProduct: Product = {
      id: Date.now().toString(),
      name: '',
      quantity: 1,
      price: 0,
    };
    onChange([...products, newProduct]);
  };

  const removeProduct = (id: string) => {
    onChange(products.filter(p => p.id !== id));
  };

  const updateProduct = (id: string, field: keyof Product, value: string | number) => {
    onChange(
      products.map(p =>
        p.id === id ? { ...p, [field]: value } : p
      )
    );
  };

  const subtotal = products.reduce((sum, product) => sum + (product.quantity * product.price), 0);
  const tax = subtotal * (taxRate / 100);
  const total = subtotal + tax;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Products / Services</h2>
        <button
          onClick={addProduct}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} />
          Add Product
        </button>
      </div>

      <div className="space-y-4">
        {products.map((product) => (
          <div key={product.id} className="flex gap-3 items-start border-b border-gray-200 pb-4">
            <div className="flex-1">
              <input
                type="text"
                value={product.name}
                onChange={(e) => updateProduct(product.id, 'name', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Product/Service name"
              />
            </div>
            <div className="w-24">
              <input
                type="number"
                value={product.quantity}
                onChange={(e) => updateProduct(product.id, 'quantity', parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Qty"
                min="1"
              />
            </div>
            <div className="w-32">
              <input
                type="number"
                value={product.price}
                onChange={(e) => updateProduct(product.id, 'price', parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Price"
                min="0"
                step="0.01"
              />
            </div>
            <div className="w-32 px-3 py-2 text-right font-medium text-gray-700">
              {currency}{(product.quantity * product.price).toFixed(2)}
            </div>
            <button
              onClick={() => removeProduct(product.id)}
              className="text-red-600 hover:text-red-700 p-2"
            >
              <Trash2 size={20} />
            </button>
          </div>
        ))}

        {products.length === 0 && (
          <div className="text-center text-gray-500 py-8">
            No products added yet. Click "Add Product" to get started.
          </div>
        )}
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tax Rate (%)
          </label>
          <input
            type="number"
            value={taxRate}
            onChange={(e) => onTaxRateChange(parseFloat(e.target.value) || 0)}
            className="w-32 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            min="0"
            max="100"
            step="0.1"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-gray-700">
            <span>Subtotal:</span>
            <span className="font-medium">{currency}{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-700">
            <span>Tax ({taxRate}%):</span>
            <span className="font-medium">{currency}{tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t border-gray-300">
            <span>Total:</span>
            <span className="text-blue-600">{currency}{total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
