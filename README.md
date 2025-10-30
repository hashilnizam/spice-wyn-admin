# Spicewyn Admin Dashboard

A modern, feature-rich eCommerce admin dashboard built with Next.js 15, featuring a beautiful dark theme, multiple color schemes, and comprehensive product management capabilities.

## 👨‍💻 **Created & Developed by: [Hashil Nisam](https://github.com/hashilnizam)**

**Core Architecture & Logic**: Hashil Nisam  
**UI/UX Design & Implementation**: Hashil Nisam  
**Mobile Optimization**: Hashil Nisam

---

![Next.js](https://img.shields.io/badge/Next.js-15.2.4-black)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-38bdf8)

## ✨ Features

### 🎨 Multiple Themes
- **Default** - Modern dark theme with purple/blue accents
- **Minimalist** - iOS-style glassmorphism with light colors and frosted glass effects
- **Dark** - Pure dark theme with purple and cyan accents
- **High Contrast** - Maximum accessibility with dark green on black

### 📊 Dashboard
- Real-time statistics cards
- Interactive charts (Sales, Orders, Revenue)
- Recent orders table
- Best-selling products
- Revenue breakdown by category

### 🛍️ eCommerce Features

#### **Catalog Management**
- **Products**
  - Product listing with search and filters
  - Add/Edit products with image upload
  - Category management
  - Stock tracking
  - Price management

- **Categories**
  - Create and manage product categories
  - Category hierarchy
  - Category-based filtering

#### **Sales Management**
- Order listing with status filters
- Order details view
- Order creation and editing
- Status tracking (Pending, Processing, Shipped, Delivered)

#### **Customer Management**
- Customer listing
- Customer details
- Order history per customer
- Customer analytics

#### **Reports**
- Products viewed
- Sales reports
- Return reports
- Customer order analytics
- Shipping reports

### ⚙️ Settings
- **General**: Meta tags, theme selection, layout options
- **Store**: Store name, email, phone configuration
- **Localization**: Currency and timezone settings
- **Products**: Review settings, stock visibility, wishlist
- **Customers**: Guest checkout, welcome emails, loyalty program

### 🎯 UI/UX Features
- **Responsive design** - Works on all devices
- **Nested sidebar navigation** - Organized menu structure
- **Active state indicators** - Visual feedback for current page
- **Auto-expanding menus** - Smart navigation behavior
- **Smooth animations** - Polished user experience
- **Custom scrollbars** - Theme-aware scrollbar styling
- **Toast notifications** - User feedback system

## 🚀 Tech Stack

- **Framework**: [Next.js 15.2.4](https://nextjs.org/)
- **UI Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [TailwindCSS 4](https://tailwindcss.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: [Geist & Geist Mono](https://vercel.com/font)
- **Analytics**: [Vercel Analytics](https://vercel.com/analytics)

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Steps

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/spice-wine-admin.git
cd spice-wine-admin
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Run the development server**
```bash
npm run dev
# or
yarn dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
spice-wine-admin/
├── app/
│   ├── context/
│   │   └── theme-context.tsx      # Theme management
│   ├── orders/
│   │   ├── page.tsx               # Orders list
│   │   └── detail/                # Order details
│   ├── products/
│   │   ├── page.tsx               # Products list
│   │   ├── add/                   # Add product
│   │   ├── edit/                  # Edit product
│   │   └── categories/            # Categories
│   ├── settings/
│   │   └── page.tsx               # Settings page
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Dashboard
├── components/
│   ├── sidebar.tsx                # Navigation sidebar
│   ├── layout-wrapper.tsx         # Page layout wrapper
│   └── ...
├── public/                        # Static assets
└── package.json
```

## 🎨 Theme System

The dashboard includes a powerful theme system with instant switching and localStorage persistence.

### Using Themes

1. Navigate to **Settings** page
2. Select your preferred theme from the dropdown
3. Changes apply instantly and save automatically

### Adding Custom Themes

Edit `app/context/theme-context.tsx`:

```typescript
const themes: Record<Theme, ThemeColors> = {
  "Your Theme Name": {
    background: "#hex",
    cardBg: "#hex",
    cardBorder: "#hex",
    text: "#hex",
    textSecondary: "#hex",
    primary: "#hex",
    primaryHover: "#hex",
    accent: "#hex",
    success: "#hex",
    error: "#hex",
    chartPrimary: "#hex",
    chartSecondary: "#hex",
  },
}
```

## 📱 Pages

| Page | Route | Description |
|------|-------|-------------|
| Dashboard | `/` | Main analytics dashboard |
| Products | `/products` | Product listing |
| Add Product | `/products/add` | Create new product |
| Edit Product | `/products/edit` | Modify existing product |
| Categories | `/products/categories` | Manage categories |
| Orders | `/orders` | Order management |
| Order Detail | `/orders/detail` | View order details |
| Settings | `/settings` | App configuration |

## 🎯 Key Components

### Sidebar
- Nested navigation with dropdowns
- Active state tracking
- Auto-expand on active child
- Responsive mobile menu

### Theme Provider
- Context-based theme management
- CSS variable injection
- LocalStorage persistence
- Real-time updates

### Layout Wrapper
- Consistent page structure
- Header with breadcrumbs
- Responsive container
- Theme-aware styling

## 🛠️ Development

### Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

### Code Style
- TypeScript for type safety
- Functional components with hooks
- TailwindCSS for styling
- ESLint for code quality

## 🎨 Customization

### Colors
Modify theme colors in `app/context/theme-context.tsx`

### Layout
Edit `components/layout-wrapper.tsx` for global layout changes

### Sidebar
Customize navigation in `components/sidebar.tsx`

### Styling
Global styles in `app/globals.css`

## 📈 Features Roadmap

- [ ] User authentication
- [ ] Real API integration
- [ ] Advanced filtering and sorting
- [ ] Bulk operations
- [ ] Export to CSV/PDF
- [ ] Email notifications
- [ ] Multi-language support
- [ ] Dark/Light mode toggle in header

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👏 Acknowledgments

- Next.js team for the amazing framework
- Vercel for hosting and analytics
- Lucide for beautiful icons
- Recharts for chart components

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

**Made with ❤️ using Next.js and TailwindCSS**
