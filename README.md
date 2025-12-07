# HRM Pro 🚀

A modern Human Resource Management system built with **TailwindCSS** and **Vanilla JavaScript** featuring a beautiful **Glassmorphism** design.

## ✨ Features

- ✅ **Authentication System** - Secure login with credentials (admin/admin123)
- ✅ **Dark Mode** - Light/Dark/System theme toggle with localStorage persistence
- ✅ **Responsive Design** - Fully responsive across all devices
- ✅ **Employee Management** - Complete CRUD operations for employee data
- ✅ **Dashboard** - Beautiful Bento Grid layout with statistics
- ✅ **Search & Filter** - Real-time employee search and department filtering
- ✅ **Glassmorphism UI** - Modern design with backdrop blur effects
- ✅ **Animations** - Smooth transitions and fade-in effects
- ✅ **Toast Notifications** - User-friendly feedback system

## 📂 Project Structure

```
hrm-pro/
├── index.html              # Main application page
├── login.html              # Login page
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind configuration
├── README.md               # Project documentation
├── src/
│   └── input.css           # Tailwind source with custom classes
├── dist/
│   └── output.css          # Compiled Tailwind CSS
└── js/
    ├── app.js                   # Main SPA router
    ├── auth.js                  # Authentication logic
    ├── theme.js                 # Theme management (Light/Dark/System)
    ├── sidebar.js               # Sidebar navigation
    ├── login.js                 # Login form handler
    ├── employees.js             # Employee data & CRUD operations
    ├── employeeManagement.js    # Employee UI functions (cards, modals, etc.)
    ├── helpers.js               # Helper functions (badges, stars, toast)
    └── pages/
        ├── dashboard.js         # Dashboard page content
        ├── employees.js         # Employees page content
        ├── performance.js       # Performance page content
        └── reports.js           # Reports page content
```

## 🎨 Design Features

### Glassmorphism Theme
- Semi-transparent backgrounds with backdrop blur
- Subtle borders and shadows
- Smooth hover effects and transitions
- Modern gradient accents

### Color Schemes
- **Blue**: Engineering/IT Department
- **Green**: Sales Department  
- **Purple**: Marketing Department
- **Yellow/Orange**: Operations Department
- **Red**: Finance Department
- **Pink**: HR Department

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- pnpm (or npm)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hrm-pro
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start development server**
   ```bash
   pnpm run dev
   ```

4. **Build for production**
   ```bash
   pnpm run build
   ```

### Available Scripts

- `pnpm run dev` - Start TailwindCSS watch mode for development
- `pnpm run build` - Build minified CSS for production

## 🔐 Default Login Credentials

- **Username**: `admin`
- **Password**: `admin123`

## 💾 Data Storage

- All data is stored in **localStorage**
- Includes: authentication tokens, theme preferences, and employee records
- Sample data with 8 employees pre-loaded

## 🎯 Page Breakdown

### Dashboard
- Welcome message with username
- Statistics cards (Total Employees, Payroll, Average Rating)
- Recent Activities timeline
- Department Overview with progress bars

### Employees
- **Statistics Row**: Total Employees, Departments, Avg. Salary, Avg. Rating
- **Search & Filter**: Real-time search + department filter dropdown
- **Employee Cards**: Grid layout with profile info, contact details, rating
- **Actions**: Profile button (edit) and Bonus button (coming soon)
- **CRUD Operations**: Add, Edit, Delete employees with modal forms

### Performance
- Placeholder page (Coming Soon)

### Reports
- Placeholder page (Coming Soon)

## 📱 Responsive Breakpoints

- **Mobile**: 1 column
- **Small (sm: 640px+)**: 2 columns for employee cards
- **Large (lg: 1024px+)**: 2 columns for employee cards, 3 columns for dashboard
- **Extra Large (xl: 1280px+)**: 3 columns for employee cards, 4 columns for statistics
- **2XL (2xl: 1536px+)**: 4 columns for employee cards

## 🔧 Customization

### Adding New Departments

1. Edit `js/employeeManagement.js`:
   ```javascript
   const departments = ['Engineering', 'Sales', 'Marketing', 'Operations', 'Finance', 'HR', 'YourDept'];
   ```

2. Update `js/helpers.js` with department colors:
   ```javascript
   'YourDept': 'bg-color-100 dark:bg-color-900/30 text-color-600'
   ```

### Theme Colors

Modify `tailwind.config.js` to customize the color palette or add new themes.

## 🛠 Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - TailwindCSS 3.4.0 with custom utilities
- **JavaScript (ES6+)** - Vanilla JS, no frameworks
- **TailwindCSS CLI** - Build tool
- **localStorage** - Client-side data persistence

## 📊 Sample Employee Data

8 pre-loaded employees across different departments:
- Sarah Johnson (Engineering)
- Michael Chen (Sales)
- Emily Rodriguez (Marketing)
- David Kim (Engineering)
- Lisa Anderson (Operations)
- James Wilson (Sales)
- Maria Garcia (Marketing)
- Robert Taylor (Engineering)

## 🐛 Known Issues & Future Enhancements

- ✅ Completed: Dashboard, Employee Management, Theme Toggle, Responsive Design
- 🚧 In Progress: None
- 📋 Planned:
  - Performance Review System
  - Reports & Analytics Dashboard
  - Bonus Management System
  - Export employee data (CSV/PDF)
  - Advanced filtering options
  - Employee profile pictures

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Created with ❤️ using modern web technologies

## 🙏 Acknowledgments

- TailwindCSS for the utility-first CSS framework
- HeroIcons for beautiful SVG icons
- Glassmorphism design trend inspiration

---

**Note**: This is a frontend-only application. For production use, integrate with a backend API and database.
