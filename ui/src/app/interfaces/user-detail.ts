export interface UserDetail {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    roles: string[];
    phoneNumber: string;
    twoFactorEnabled: true;
    phoneNumberConfirmed: true;
    accessFailedCount: 0;
  }