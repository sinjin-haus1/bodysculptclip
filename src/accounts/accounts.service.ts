import { Injectable } from '@nestjs/common';
import { ObjectId } from 'mongodb';

@Injectable()
export class AccountsService {
  private accounts: Map<string, any>;

  constructor() {
    this.accounts = new Map();
  }

  async create(vendorId: string): Promise<any> {
    const _id = new ObjectId().toString();
    const account = {
      _id,
      vendorId,
      videosThisMonth: 0,
      totalVideos: 0,
      subscriptionTier: 'free',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.accounts.set(_id, account);
    return account;
  }

  async findByVendor(vendorId: string): Promise<any> {
    return Array.from(this.accounts.values()).find(a => a.vendorId === vendorId);
  }

  async incrementVideoCount(vendorId: string): Promise<void> {
    const account = await this.findByVendor(vendorId);
    if (account) {
      account.videosThisMonth++;
      account.totalVideos++;
      account.updatedAt = new Date();
    }
  }
}