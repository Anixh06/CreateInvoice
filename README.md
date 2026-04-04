# Invoice Generator

[![Vite](https://img.shields.io/badge/Vite-5F67EE?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

A modern web application for generating professional invoices. Fill out user, client, and product details, preview the invoice live, and export it as a PDF.

## ✨ Features
- 📝 **User & Client Forms**: Capture billing details easily.
- 🛒 **Dynamic Product List**: Add/remove products with quantities and prices.
- 👁️ **Live Invoice Preview**: Real-time updates with professional styling.
- 📄 **PDF Export**: Generate and download invoices using jsPDF and html2canvas.
- 🎨 **Responsive Design**: Built with Tailwind CSS for all devices.
- 🚀 **Fast Development**: Powered by Vite for instant hot reloads.
- 🔐 **Supabase Ready**: Integrated auth/database support (configure as needed).

## 🛠️ Tech Stack
- **Frontend**: React 18, TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS, PostCSS
- **Icons**: Lucide React
- **PDF Generation**: jsPDF, html2canvas
- **Backend**: Supabase (optional)
- **Linting**: ESLint, TypeScript checks

## 🚀 Quick Start

1. **Clone/Navigate**:
   ```bash
   cd /path/to/invoiceGenerator
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

4. **Build for Production**:
   ```bash
   npm run build
   npm run preview
   ```

## 📖 Usage

1. **Fill Forms**:
   - Enter **User** details (your business info).
   - Add **Client** billing address.
   - Input **Products**: Name, description, quantity, price (auto-calculates totals).

2. **Preview**: See live invoice updates in the preview pane.

3. **Generate PDF**:
   - Click "Download PDF" – uses invoice number `INV-XXXXXX` and current date.
   - Saves as downloadable PDF.

Example workflow in `src/App.tsx` handles data aggregation and PDF call to `utils/pdfGenerator.ts`.

## 📁 Project Structure
```
invoiceGenerator/
├── src/
│   ├── components/
│   │   ├── ClientForm.tsx
│   │   ├── UserForm.tsx
│   │   ├── ProductList.tsx
│   │   └── InvoicePreview.tsx
│   ├── utils/
│   │   └── pdfGenerator.ts
│   ├── App.tsx (main logic)
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── vite.config.ts
├── TODO.md
└── ...
```

## 🔧 Customization
- **Supabase**: Add your URL/anon key in env vars or App.tsx.
- **Styling**: Edit `src/index.css` or Tailwind config.
- **PDF**: Tweak `pdfGenerator.ts` for custom templates.
- **Invoice Number**: Customize prefix/logic in App.tsx.

## 🧪 Development Scripts
| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run lint` | Lint code |
| `npm run typecheck` | TypeScript check |
| `npm run preview` | Preview build |

## 🤝 Contributing
See [TODO.md](TODO.md) for planned features.
- Fork, PRs welcome!
- Run `npm run lint` before commit.

## 📄 License
MIT – feel free to use/modify!

---
Built with ❤️ using Vite React TS starter.

