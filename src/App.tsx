import { useState, useRef } from 'react';
import { Download, FileText, Upload } from 'lucide-react';
import { InvoiceData, UserInfo, ClientInfo, Product } from './types';
import UserForm from './components/UserForm';
import ClientForm from './components/ClientForm';
import ProductList from './components/ProductList';
import InvoicePreview from './components/InvoicePreview';
import { generatePDF } from './utils/pdfGenerator';

function App() {
  const [user, setUser] = useState<UserInfo>({
    name: '',
    email: '',
    phone: '',
    address: '',
  });

  const [client, setClient] = useState<ClientInfo>({
    name: '',
    email: '',
    phone: '',
    address: '',
  });

  const [products, setProducts] = useState<Product[]>([]);
  const [taxRate, setTaxRate] = useState(18);
  const [currency, setCurrency] = useState('$');
  const [logo, setLogo] = useState('');
  const [customInvoiceNumber, setCustomInvoiceNumber] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const invoiceNumber = customInvoiceNumber || `INV-${Date.now().toString().slice(-6)}`;
  const date = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const invoiceData: InvoiceData = {
    invoiceNumber,
    date,
    user,
    client,
    products,
    taxRate,
    currency,
    logo,
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogo(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownloadPDF = async () => {
    try {
      await generatePDF(invoiceNumber);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <FileText size={40} className="text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-800">CreateInvoice</h1>
          </div>
          <p className="text-gray-600">Generate invoices instantly</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Invoice Settings</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Invoice Number
                  </label>
                  <input
                    type="text"
                    value={customInvoiceNumber}
                    onChange={(e) => setCustomInvoiceNumber(e.target.value)}
                    placeholder={`INV-${Date.now().toString().slice(-6)}`}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">Leave blank to auto-generate</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Currency
                    </label>
                    <select
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="$">USD ($)</option>
                      <option value="€">EUR (€)</option>
                      <option value="₹">INR (₹)</option>
                      <option value="£">GBP (£)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Upload Logo
                    </label>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleLogoUpload}
                      accept="image/*"
                      className="hidden"
                    />
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full flex items-center justify-center gap-2 px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                    >
                      <Upload size={18} />
                      {logo ? 'Change Logo' : 'Upload Logo'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <UserForm user={user} onChange={setUser} />
            <ClientForm client={client} onChange={setClient} />
            <ProductList
              products={products}
              onChange={setProducts}
              taxRate={taxRate}
              onTaxRateChange={setTaxRate}
              currency={currency}
            />

            <button
              onClick={handleDownloadPDF}
              className="w-full flex items-center justify-center gap-3 bg-green-600 text-white px-6 py-4 rounded-lg hover:bg-green-700 transition-colors text-lg font-semibold shadow-lg"
            >
              <Download size={24} />
              Download Invoice as PDF
            </button>
          </div>

          <div className="lg:sticky lg:top-8 h-fit">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Live Preview</h2>
            <InvoicePreview data={invoiceData} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
