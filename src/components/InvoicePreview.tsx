import { InvoiceData } from '../types';

interface InvoicePreviewProps {
  data: InvoiceData;
}

export default function InvoicePreview({ data }: InvoicePreviewProps) {
  const subtotal = data.products.reduce((sum, product) => sum + (product.quantity * product.price), 0);
  const tax = subtotal * (data.taxRate / 100);
  const total = subtotal + tax;

  return (
    <div id="invoice-preview" className="bg-white rounded-lg shadow-md p-8 max-w-4xl">
      <div className="flex justify-between items-start mb-8">
        <div>
          {data.logo && (
            <img src={data.logo} alt="Logo" className="h-16 w-auto mb-4 object-contain" />
          )}
          <h1 className="text-3xl font-bold text-gray-800">INVOICE</h1>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-600">Invoice Number</div>
          <div className="text-lg font-semibold text-gray-800">{data.invoiceNumber}</div>
          <div className="text-sm text-gray-600 mt-2">Date</div>
          <div className="text-gray-800">{data.date}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8 mb-8">
        <div>
          <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2">From</h3>
          <div className="text-gray-800">
            <div className="font-semibold">{data.user.name || 'Your Name'}</div>
            <div className="text-sm">{data.user.email}</div>
            <div className="text-sm">{data.user.phone}</div>
            <div className="text-sm whitespace-pre-line">{data.user.address}</div>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2">Bill To</h3>
          <div className="text-gray-800">
            <div className="font-semibold">{data.client.name || 'Client Name'}</div>
            <div className="text-sm">{data.client.email}</div>
            <div className="text-sm">{data.client.phone}</div>
            <div className="text-sm whitespace-pre-line">{data.client.address}</div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-300">
              <th className="text-left py-3 text-sm font-semibold text-gray-700 uppercase">Description</th>
              <th className="text-right py-3 text-sm font-semibold text-gray-700 uppercase w-20">Qty</th>
              <th className="text-right py-3 text-sm font-semibold text-gray-700 uppercase w-32">Unit Price</th>
              <th className="text-right py-3 text-sm font-semibold text-gray-700 uppercase w-32">Amount</th>
            </tr>
          </thead>
          <tbody>
            {data.products.map((product) => (
              <tr key={product.id} className="border-b border-gray-200">
                <td className="py-3 text-gray-800">{product.name || 'Product Name'}</td>
                <td className="py-3 text-right text-gray-800">{product.quantity}</td>
                <td className="py-3 text-right text-gray-800">{data.currency}{product.price.toFixed(2)}</td>
                <td className="py-3 text-right text-gray-800 font-medium">
                  {data.currency}{(product.quantity * product.price).toFixed(2)}
                </td>
              </tr>
            ))}
            {data.products.length === 0 && (
              <tr>
                <td colSpan={4} className="py-8 text-center text-gray-500">
                  No products added yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end">
        <div className="w-64">
          <div className="flex justify-between py-2 text-gray-700">
            <span>Subtotal:</span>
            <span className="font-medium">{data.currency}{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-2 text-gray-700">
            <span>Tax ({data.taxRate}%):</span>
            <span className="font-medium">{data.currency}{tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-3 border-t-2 border-gray-300 text-xl font-bold text-gray-900">
            <span>Total:</span>
            <span className="text-blue-600">{data.currency}{total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-gray-200 text-center text-sm text-gray-600">
        <p>Thank you for your business!</p>
      </div>
    </div>
  );
}
