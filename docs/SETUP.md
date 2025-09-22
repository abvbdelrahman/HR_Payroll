# HR Payroll System - Setup Guide

## Quick Start

### 1. Prerequisites
- Node.js (v18 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### 2. Installation

```bash
# Clone the repository
git clone <repository-url>
cd hr-payroll-system

# Install dependencies
npm install
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```env
# Database Configuration
DATABASE_URL="postgresql://username:password@localhost:5432/hr_payroll"

# JWT Configuration
JWT_SECRET="your-super-secret-jwt-key-here"

# Email Configuration
EMAIL_USER="your-email@gmail.com"
EMAIL_PASS="your-app-password"

# Server Configuration
PORT=3000
NODE_ENV=development

# OAuth Configuration (Optional)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
FACEBOOK_APP_ID="your-facebook-app-id"
FACEBOOK_APP_SECRET="your-facebook-app-secret"
```

### 4. Database Setup

```bash
# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# (Optional) Seed the database
npx prisma db seed
```

### 5. Start the Application

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

### 6. Access the Application

- **API Base URL**: `http://localhost:3000`
- **Swagger Documentation**: `http://localhost:3000/api/docs`
- **Health Check**: `http://localhost:3000/health`

## Database Schema

The application uses the following main entities:

- **Users**: User accounts and authentication
- **Employees**: Employee information and job details
- **Departments**: Department management
- **Attendance**: Daily attendance tracking
- **Leaves**: Leave requests and approvals
- **Payroll**: Salary and payment records

## Default User Roles

1. **SUPER_ADMIN**: Full system access
2. **HR_MANAGER**: HR management capabilities
3. **EMPLOYEE**: Basic employee functions

## API Testing

### Using Swagger UI
1. Navigate to `http://localhost:3000/api/docs`
2. Click "Authorize" button
3. Enter your JWT token
4. Test the endpoints

### Using cURL

```bash
# Register a new user
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123!",
    "role": "EMPLOYEE"
  }'

# Login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'
```

## Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Check PostgreSQL is running
   - Verify DATABASE_URL in .env file
   - Ensure database exists

2. **JWT Secret Error**
   - Make sure JWT_SECRET is set in .env
   - Use a strong, random secret

3. **Email Configuration**
   - For Gmail, use App Password instead of regular password
   - Enable 2-factor authentication first

4. **Port Already in Use**
   - Change PORT in .env file
   - Kill the process using the port

### Logs

Application logs are stored in:
- `logs/application.log` - General logs
- `logs/error.log` - Error logs only

## Development

### Available Scripts

```bash
npm run start:dev    # Start in development mode
npm run build        # Build the application
npm run start:prod   # Start in production mode
npm run format       # Format code with Prettier
npm run lint         # Run ESLint
```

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
└── prisma/         # Database schema
```

## Security Features

- **JWT Authentication** with role-based access control
- **Rate Limiting** to prevent abuse
- **Input Validation** with class-validator
- **Password Hashing** with bcrypt
- **CORS Protection**
- **SQL Injection Protection** with Prisma ORM

## Performance Features

- **Database Indexes** for optimized queries
- **Connection Pooling** with Prisma
- **Request/Response Logging**
- **Error Handling** with global filters

## Monitoring

- **Health Check Endpoint**: `/health`
- **Application Logs**: Winston logger
- **Performance Metrics**: Request timing
- **Error Tracking**: Detailed error logs

## Support

For issues and questions:
1. Check the logs in `logs/` directory
2. Review the API documentation at `/api/docs`
3. Verify environment configuration
4. Check database connectivity

## Next Steps

1. **Create your first user** via registration endpoint
2. **Set up departments** for your organization
3. **Add employees** to the system
4. **Configure payroll** settings
5. **Test the complete workflow**

---

**Happy coding! 🚀**
