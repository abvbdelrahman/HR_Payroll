-- CreateIndex
CREATE INDEX "Attendance_employeeId_idx" ON "public"."Attendance"("employeeId");

-- CreateIndex
CREATE INDEX "Attendance_date_idx" ON "public"."Attendance"("date");

-- CreateIndex
CREATE INDEX "Attendance_employeeId_date_idx" ON "public"."Attendance"("employeeId", "date");

-- CreateIndex
CREATE INDEX "Employee_userId_idx" ON "public"."Employee"("userId");

-- CreateIndex
CREATE INDEX "Employee_departmentId_idx" ON "public"."Employee"("departmentId");

-- CreateIndex
CREATE INDEX "Employee_jobTitle_idx" ON "public"."Employee"("jobTitle");

-- CreateIndex
CREATE INDEX "Employee_hireDate_idx" ON "public"."Employee"("hireDate");

-- CreateIndex
CREATE INDEX "Leave_employeeId_idx" ON "public"."Leave"("employeeId");

-- CreateIndex
CREATE INDEX "Leave_status_idx" ON "public"."Leave"("status");

-- CreateIndex
CREATE INDEX "Leave_startDate_idx" ON "public"."Leave"("startDate");

-- CreateIndex
CREATE INDEX "Leave_employeeId_status_idx" ON "public"."Leave"("employeeId", "status");

-- CreateIndex
CREATE INDEX "Payroll_employeeId_idx" ON "public"."Payroll"("employeeId");

-- CreateIndex
CREATE INDEX "Payroll_month_idx" ON "public"."Payroll"("month");

-- CreateIndex
CREATE INDEX "Payroll_createdAt_idx" ON "public"."Payroll"("createdAt");

-- CreateIndex
CREATE INDEX "Payroll_employeeId_month_idx" ON "public"."Payroll"("employeeId", "month");

-- CreateIndex
CREATE INDEX "User_email_idx" ON "public"."User"("email");

-- CreateIndex
CREATE INDEX "User_role_idx" ON "public"."User"("role");

-- CreateIndex
CREATE INDEX "User_createdAt_idx" ON "public"."User"("createdAt");
