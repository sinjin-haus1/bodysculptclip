import { Injectable } from '@nestjs/common';
import { ObjectId } from 'mongodb';
import { MongoMemoryServer } from 'mongodb-memory-server';

@Injectable()
export class VendorsService {
  private mongoServer: MongoMemoryServer;
  private db: any;
  private vendors: Map<string, any>;

  constructor() {
    this.vendors = new Map();
  }

  async onModuleInit() {
    this.mongoServer = await MongoMemoryServer.create();
    const uri = this.mongoServer.getUri();
    this.db = await import('mongodb').then(m => m.MongoClient.connect(uri));
  }

  async create(data: any): Promise<any> {
    const _id = new ObjectId().toString();
    const vendor = {
      _id,
      ...data,
      videoCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.vendors.set(_id, vendor);
    return vendor;
  }

  async findAll(): Promise<any[]> {
    return Array.from(this.vendors.values());
  }

  async findOne(id: string): Promise<any> {
    return this.vendors.get(id);
  }

  async incrementVideoCount(id: string): Promise<void> {
    const vendor = this.vendors.get(id);
    if (vendor) {
      vendor.videoCount++;
      vendor.updatedAt = new Date();
      this.vendors.set(id, vendor);
    }
  }
}