# HR Payroll System API

A comprehensive HR and Payroll management system built with NestJS, Prisma, and PostgreSQL.

## 🚀 Features

### 🔐 Authentication & Authorization
- **JWT-based Authentication** with role-based access control
- **OAuth Integration** (Google, Facebook)
- **Rate Limiting** for API protection
- **Password Hashing** with bcrypt

### 👥 User Management
- **Role-based System**: SUPER_ADMIN, HR_MANAGER, EMPLOYEE
- **User Registration & Login**
- **Profile Management**

### 👨‍💼 Employee Management
- **Employee CRUD Operations**
- **Department Assignment**
- **Job Title & Salary Management**
- **Contract Management**

### ⏰ Attendance System
- **Check-in/Check-out Tracking**
- **Daily Attendance Records**
- **Hours Worked Calculation**

### 🏖️ Leave Management
- **Leave Request System**
- **Approval/Rejection Workflow**
- **Leave Types**: Annual, Sick, Unpaid
- **Status Tracking**: Pending, Approved, Rejected

### 💰 Payroll System
- **Salary Management**
- **Bonus & Deduction Tracking**
- **Tax Calculations**
- **PDF Payslip Generation**
- **Monthly Payroll Processing**

### 📧 Notification System
- **Email Notifications**
- **Welcome Emails**
- **Login Alerts**
- **Leave Notifications**

## 🛠️ Tech Stack

- **Backend**: NestJS, TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT, Passport.js
- **Documentation**: Swagger/OpenAPI
- **Email**: Nodemailer
- **PDF Generation**: PDFKit
- **Rate Limiting**: @nestjs/throttler
- **Logging**: Winston

## 📋 Prerequisites

- Node.js (v18 or higher)
- PostgreSQL
- npm or yarn

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hr-payroll-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/hr_payroll"
   JWT_SECRET="your-super-secret-jwt-key"
   EMAIL_USER="your-email@gmail.com"
   EMAIL_PASS="your-app-password"
   PORT=3000
   ```

4. **Database Setup**
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

5. **Start the application**
   ```bash
   # Development
   npm run start:dev
   
   # Production
   npm run build
   npm run start:prod
   ```

## 📚 API Documentation

Once the application is running, visit:
- **Swagger UI**: `http://localhost:3000/api/docs`
- **API Base URL**: `http://localhost:3000`

### Documentation Files
- **[API Documentation](docs/API.md)** - Complete API reference
- **[Setup Guide](docs/SETUP.md)** - Detailed setup instructions
- **[README](README.md)** - Project overview and features

## 🔐 Authentication

### Register a new user
```bash
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "role": "EMPLOYEE"
}
```

### Login
```bash
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

### Using the API with Authentication
```bash
# Include the JWT token in the Authorization header
Authorization: Bearer <your-jwt-token>
```

## 👥 User Roles & Permissions

### SUPER_ADMIN
- Full system access
- Can delete users and departments
- Can manage all employees and payrolls

### HR_MANAGER
- Employee management
- Department management
- Payroll management
- Leave approval/rejection
- Cannot delete users or departments

### EMPLOYEE
- Check-in/check-out
- Request leaves
- View own information
- View payslips

## 📊 API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - User login
- `POST /auth/logout` - User logout
- `GET /auth/google` - Google OAuth
- `GET /auth/facebook` - Facebook OAuth

### Users
- `GET /users` - Get all users (HR_MANAGER+)
- `GET /users/:id` - Get user by ID
- `POST /users` - Create user (HR_MANAGER+)
- `PATCH /users/:id` - Update user (HR_MANAGER+)
- `DELETE /users/:id` - Delete user (SUPER_ADMIN only)

### Employees
- `GET /employees` - Get all employees (HR_MANAGER+)
- `GET /employees/:id` - Get employee by ID
- `POST /employees` - Create employee (HR_MANAGER+)
- `PATCH /employees/:id` - Update employee (HR_MANAGER+)
- `DELETE /employees/:id` - Delete employee (SUPER_ADMIN only)

### Departments
- `GET /departments` - Get all departments
- `GET /departments/:id` - Get department by ID
- `POST /departments` - Create department (HR_MANAGER+)
- `PATCH /departments/:id` - Update department (HR_MANAGER+)
- `DELETE /departments/:id` - Delete department (SUPER_ADMIN only)

### Attendance
- `POST /attendance/check-in` - Check in (EMPLOYEE only)
- `POST /attendance/check-out` - Check out (EMPLOYEE only)
- `GET /attendance/:employeeId` - Get attendance records

### Leaves
- `POST /leaves` - Request leave (EMPLOYEE only)
- `PATCH /leaves/:id/approve` - Approve leave (HR_MANAGER+)
- `PATCH /leaves/:id/reject` - Reject leave (HR_MANAGER+)
- `GET /leaves` - Get all leaves (HR_MANAGER+)

### Payroll
- `POST /payroll` - Create payroll (HR_MANAGER+)
- `POST /payroll/generate/:month` - Generate monthly payroll (HR_MANAGER+)
- `GET /payroll/:employeeId/:month` - Get payslip

## 🛡️ Security Features

### Rate Limiting
- **Registration**: 2 attempts per minute
- **Login**: 5 attempts per minute
- **Check-in/Check-out**: 2 attempts per minute
- **Leave Requests**: 3 attempts per 5 minutes
- **Payroll Generation**: 2 attempts per 5 minutes

### Input Validation
- **Strong Password Requirements**
- **Email Format Validation**
- **Data Type Validation**
- **Length Limits**

### Error Handling
- **Global Exception Filter**
- **Detailed Error Messages**
- **Logging System**

## 📝 Database Schema

### Core Tables
- **Users**: User accounts and authentication
- **Employees**: Employee information and job details
- **Departments**: Department management
- **Attendance**: Daily attendance tracking
- **Leaves**: Leave requests and approvals
- **Payroll**: Salary and payment records

### Relationships
- User → Employee (1:1)
- Department → Employee (1:many)
- Employee → Attendance (1:many)
- Employee → Leaves (1:many)
- Employee → Payroll (1:many)

## 🔧 Development

### Project Structure
```
src/
├── auth/           # Authentication module
├── users/          # User management
├── employees/      # Employee management
├── departments/    # Department management
├── attendance/     # Attendance tracking
├── leaves/         # Leave management
├── payroll/        # Payroll system
├── notifications/  # Email notifications
├── common/         # Shared utilities
│   ├── decorators/ # Custom decorators
│   ├── filters/    # Exception filters
│   ├── Guards/     # Authentication guards
│   └── services/   # Shared services
└── prisma/         # Database schema
```

### Available Scripts
```bash
npm run start:dev    # Start in development mode
npm run build        # Build the application
npm run start:prod   # Start in production mode
npm run format       # Format code with Prettier
npm run lint         # Run ESLint
```

## 🚀 Deployment

### Environment Variables
```env
DATABASE_URL="postgresql://username:password@localhost:5432/hr_payroll"
JWT_SECRET="your-super-secret-jwt-key"
EMAIL_USER="your-email@gmail.com"
EMAIL_PASS="your-app-password"
PORT=3000
NODE_ENV=production
```

### Production Build
```bash
npm run build
npm run start:prod
```

## 📊 Performance Features

### Database Optimization
- **Indexes** on frequently queried columns
- **Composite Indexes** for complex queries
- **Foreign Key Constraints**

### Caching
- **Rate Limiting** with in-memory storage
- **JWT Token** caching

### Logging
- **Winston Logger** with multiple transports
- **Console, File, and Error** logging
- **Performance Monitoring**

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the API documentation at `/api/docs`
- Review the logs for debugging

## 🎯 Roadmap

- [ ] Mobile app integration
- [ ] Advanced reporting features
- [ ] Multi-tenant support
- [ ] Advanced analytics
- [ ] Integration with external HR systems

---

**Built with ❤️ using NestJS and TypeScript**