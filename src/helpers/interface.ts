import { Document } from "mongoose";

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  mobileNumber: string;
  zipcode?: string;
  isActive: boolean;
  isDeleted: boolean;
  lastLoginAt: Date;
  passwordHash: string;
}
