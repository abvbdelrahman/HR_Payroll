# HR Payroll System API Documentation

## Base URL
```
http://localhost:3000
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Response Format

### Success Response
```json
{
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "statusCode": 400,
  "message": "Error description",
  "error": "Bad Request",
  "timestamp": "2025-01-27T10:30:00.000Z",
  "path": "/api/endpoint"
}
```

## Authentication Endpoints

### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "role": "EMPLOYEE"
}
```

**Response:**
```json
{
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "EMPLOYEE",
    "createdAt": "2025-01-27T10:30:00.000Z"
  }
}
```

### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response:**
```json
{
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Logout
```http
POST /auth/logout
Authorization: Bearer <token>
```

## User Management

### Get All Users
```http
GET /users
Authorization: Bearer <token>
```

**Required Role:** SUPER_ADMIN, HR_MANAGER

### Get User by ID
```http
GET /users/:id
Authorization: Bearer <token>
```

**Required Role:** SUPER_ADMIN, HR_MANAGER, EMPLOYEE

### Create User
```http
POST /users
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "SecurePass123!",
  "role": "EMPLOYEE"
}
```

**Required Role:** SUPER_ADMIN, HR_MANAGER

### Update User
```http
PATCH /users/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Jane Smith",
  "email": "jane.smith@example.com"
}
```

**Required Role:** SUPER_ADMIN, HR_MANAGER

### Delete User
```http
DELETE /users/:id
Authorization: Bearer <token>
```

**Required Role:** SUPER_ADMIN only

## Employee Management

### Get All Employees
```http
GET /employees
Authorization: Bearer <token>
```

**Required Role:** SUPER_ADMIN, HR_MANAGER

### Get Employee by ID
```http
GET /employees/:id
Authorization: Bearer <token>
```

**Required Role:** SUPER_ADMIN, HR_MANAGER, EMPLOYEE

### Create Employee
```http
POST /employees
Authorization: Bearer <token>
Content-Type: application/json

{
  "userId": 1,
  "jobTitle": "Software Developer",
  "salary": 50000,
  "hireDate": "2025-01-01",
  "departmentId": 1,
  "contractUrl": "https://example.com/contract.pdf"
}
```

**Required Role:** SUPER_ADMIN, HR_MANAGER

### Update Employee
```http
PATCH /employees/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "jobTitle": "Senior Software Developer",
  "salary": 60000
}
```

**Required Role:** SUPER_ADMIN, HR_MANAGER

### Delete Employee
```http
DELETE /employees/:id
Authorization: Bearer <token>
```

**Required Role:** SUPER_ADMIN only

## Department Management

### Get All Departments
```http
GET /departments
Authorization: Bearer <token>
```

**Required Role:** SUPER_ADMIN, HR_MANAGER, EMPLOYEE

### Get Department by ID
```http
GET /departments/:id
Authorization: Bearer <token>
```

**Required Role:** SUPER_ADMIN, HR_MANAGER, EMPLOYEE

### Create Department
```http
POST /departments
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Engineering"
}
```

**Required Role:** SUPER_ADMIN, HR_MANAGER

### Update Department
```http
PATCH /departments/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Software Engineering"
}
```

**Required Role:** SUPER_ADMIN, HR_MANAGER

### Delete Department
```http
DELETE /departments/:id
Authorization: Bearer <token>
```

**Required Role:** SUPER_ADMIN only

## Attendance Management

### Check In
```http
POST /attendance/check-in
Authorization: Bearer <token>
Content-Type: application/json

{
  "employeeId": 1,
  "checkIn": "2025-01-27T09:00:00.000Z"
}
```

**Required Role:** EMPLOYEE only

### Check Out
```http
POST /attendance/check-out
Authorization: Bearer <token>
Content-Type: application/json

{
  "employeeId": 1,
  "checkOut": "2025-01-27T17:00:00.000Z"
}
```

**Required Role:** EMPLOYEE only

### Get Attendance Records
```http
GET /attendance/:employeeId
Authorization: Bearer <token>
```

**Required Role:** SUPER_ADMIN, HR_MANAGER, EMPLOYEE

## Leave Management

### Request Leave
```http
POST /leaves
Authorization: Bearer <token>
Content-Type: application/json

{
  "employeeId": 1,
  "startDate": "2025-02-01",
  "endDate": "2025-02-05",
  "type": "ANNUAL"
}
```

**Required Role:** EMPLOYEE only

**Leave Types:**
- `ANNUAL` - Annual leave
- `SICK` - Sick leave
- `UNPAID` - Unpaid leave

### Approve Leave
```http
PATCH /leaves/:id/approve
Authorization: Bearer <token>
```

**Required Role:** SUPER_ADMIN, HR_MANAGER

### Reject Leave
```http
PATCH /leaves/:id/reject
Authorization: Bearer <token>
```

**Required Role:** SUPER_ADMIN, HR_MANAGER

### Get All Leaves
```http
GET /leaves?status=PENDING
Authorization: Bearer <token>
```

**Required Role:** SUPER_ADMIN, HR_MANAGER

**Query Parameters:**
- `status` (optional): Filter by status (PENDING, APPROVED, REJECTED)

## Payroll Management

### Create Payroll
```http
POST /payroll
Authorization: Bearer <token>
Content-Type: application/json

{
  "employeeId": 1,
  "month": "2025-01",
  "baseSalary": 5000,
  "bonuses": 500,
  "deductions": 200,
  "tax": 500
}
```

**Required Role:** SUPER_ADMIN, HR_MANAGER

### Generate Monthly Payroll
```http
POST /payroll/generate/2025-01
Authorization: Bearer <token>
```

**Required Role:** SUPER_ADMIN, HR_MANAGER

### Get Payslip
```http
GET /payroll/:employeeId/:month
Authorization: Bearer <token>
```

**Required Role:** SUPER_ADMIN, HR_MANAGER, EMPLOYEE

## Notification System

### Send Email
```http
POST /notifications/send
Authorization: Bearer <token>
Content-Type: application/json

{
  "recipientEmail": "user@example.com",
  "subject": "Important Notice",
  "message": "Your leave request has been approved"
}
```

**Required Role:** SUPER_ADMIN, HR_MANAGER

## Error Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 429 | Too Many Requests |
| 500 | Internal Server Error |

## Rate Limiting

| Endpoint | Limit | Window |
|----------|-------|--------|
| `/auth/register` | 2 requests | 1 minute |
| `/auth/login` | 5 requests | 1 minute |
| `/attendance/check-in` | 2 requests | 1 minute |
| `/attendance/check-out` | 2 requests | 1 minute |
| `/leaves` | 3 requests | 5 minutes |
| `/payroll/generate/:month` | 2 requests | 5 minutes |

## Data Validation

### User Registration
- **Name**: 2-50 characters, letters and spaces only
- **Email**: Valid email format, max 100 characters
- **Password**: Min 8 characters, must contain uppercase, lowercase, number, and special character
- **Role**: Must be one of: SUPER_ADMIN, HR_MANAGER, EMPLOYEE

### Employee Creation
- **Job Title**: 2-100 characters
- **Salary**: 0-1,000,000
- **Hire Date**: Valid date string
- **Department ID**: Must exist in departments table

### Attendance
- **Employee ID**: Must exist and be valid
- **Check-in/Check-out**: Valid date string

### Leave Request
- **Start Date**: Must be before end date
- **End Date**: Must be after start date
- **Type**: Must be ANNUAL, SICK, or UNPAID

## Examples

### Complete Workflow Example

1. **Register a new user:**
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123!",
    "role": "EMPLOYEE"
  }'
```

2. **Login:**
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'
```

3. **Check in (using the token from login):**
```bash
curl -X POST http://localhost:3000/attendance/check-in \
  -H "Authorization: Bearer <your-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "employeeId": 1,
    "checkIn": "2025-01-27T09:00:00.000Z"
  }'
```

4. **Request leave:**
```bash
curl -X POST http://localhost:3000/leaves \
  -H "Authorization: Bearer <your-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "employeeId": 1,
    "startDate": "2025-02-01",
    "endDate": "2025-02-05",
    "type": "ANNUAL"
  }'
```

## Testing

Use the Swagger UI at `http://localhost:3000/api/docs` for interactive API testing.

## Support

For API support and questions:
- Check the Swagger documentation
- Review the application logs
- Contact the development team
