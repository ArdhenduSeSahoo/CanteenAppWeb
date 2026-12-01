export interface EmployeeProfile {
  id: number;
  employeeID: string;
  name: string;
  email: string;
  employeeTypeId: number;
  isActive: boolean;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  token: string;
  expiresAt: string;
  employee: EmployeeProfile;
}
