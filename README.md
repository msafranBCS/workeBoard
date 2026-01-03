# WorkBoard - Admin Managed Worker Salary & Advance Tracker

A static web application for tracking worker salaries, work records, and advance payments. Built with vanilla JavaScript, HTML, CSS, and Bootstrap. All data is stored in browser LocalStorage.

## Features

- **Worker Management**: Add, edit, and delete workers
- **Work Records**: Track work entries with dates, types, and earned amounts
- **Payment Records**: Track advance payments, partial payments, and full payments
- **Balance Calculation**: Automatic calculation of total earned, total paid, and balance for each worker
- **PDF Export**: Generate professional PDF reports for individual workers or all workers
- **Admin Dashboard**: Full CRUD operations for managing all data
- **Worker View**: Read-only view for workers to check their records
- **Authentication**: Secure admin login with password hashing

## File Structure

```
/
├── index.html              # Worker view (read-only)
├── admin.html              # Admin dashboard
├── login.html              # Admin login page
├── vercel.json             # Vercel deployment config
├── css/
│   └── style.css           # Mobile-first responsive styles
├── js/
│   ├── storage.js          # LocalStorage wrapper & data management
│   ├── auth.js             # Admin authentication & session
│   ├── worker.js           # Worker CRUD operations
│   ├── work.js             # Work record management
│   ├── payment.js          # Payment record management
│   ├── pdf.js              # PDF generation with jsPDF
│   ├── admin.js            # Admin dashboard logic
│   └── worker-view.js      # Worker view logic
└── README.md               # This file
```

## Default Credentials

- **Username**: `admin`
- **Password**: `admin123`

⚠️ **Important**: Change the default password after first login for security.

## Local Development

1. Clone or download this repository
2. Open `index.html` in a web browser for the worker view
3. Open `login.html` in a web browser for the admin dashboard
4. No build process or server required - it's a static application

## Deployment to Vercel

### Option 1: Using Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Navigate to the project directory:
   ```bash
   cd WorkBoard
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Follow the prompts to complete deployment

### Option 2: Using GitHub Integration

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect the static site configuration
5. Click "Deploy"

### Option 3: Using Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Drag and drop the project folder or select from your repositories
4. Vercel will automatically configure and deploy

## Data Storage

All data is stored in the browser's LocalStorage under the key `workboard_data`. This means:

- Data persists across browser sessions
- Data is specific to each browser/device
- Data is stored locally and not synced across devices
- Clearing browser data will remove all records

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

Requires modern browser support for:
- LocalStorage API
- ES6 JavaScript features
- Web Crypto API (for password hashing)

## Usage

### Admin Dashboard

1. Login at `login.html` using admin credentials
2. Navigate through tabs:
   - **Workers**: Add, edit, or delete workers
   - **Add Work Entry**: Record work with date, type, and amount
   - **Add Payment**: Record payments (advance, partial, or full)
   - **View All Data**: View and manage all work and payment records
   - **Export PDFs**: Generate PDF reports

### Worker View

1. Open `index.html`
2. Select a worker from the dropdown
3. View work history, payment history, and balance summary
4. This view is read-only

## Date Format

- **Input**: DD/MM/YYYY (e.g., 03/01/2025)
- **Display**: DD/MM/YYYY
- **Storage**: YYYY-MM-DD (ISO format internally)

## Currency Format

All amounts are displayed in Sri Lankan Rupees (LKR) with thousand separators:
- Example: LKR 1,234.56

## PDF Reports

- **Individual Worker PDF**: Contains worker profile, work history, payment history, and summary
- **All Workers PDF**: Contains all workers with individual sections and an overall summary table

PDFs are generated using jsPDF library and downloaded automatically.

## Security Notes

- Admin password is hashed using SHA-256 (Web Crypto API)
- Session is stored in sessionStorage (cleared when browser closes)
- No backend server - all processing happens client-side
- Data is stored locally in browser - not suitable for production multi-user scenarios
- For production use, consider migrating to a backend database

## License

This project is provided as-is for use and modification.

## Support

For issues or questions, please refer to the code comments or create an issue in the repository.

