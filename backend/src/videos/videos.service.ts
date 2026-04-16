import { Injectable } from '@nestjs/common';
import { ObjectId } from 'mongodb';

@Injectable()
export class VideosService {
  private videos: Map<string, any>;

  constructor() {
    this.videos = new Map();
  }

  async create(data: any): Promise<any> {
    const _id = new ObjectId().toString();
    const video = {
      _id,
      ...data,
      status: 'pending',
      outputUrl: null,
      views: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.videos.set(_id, video);
    return video;
  }

  async findAll(): Promise<any[]> {
    return Array.from(this.videos.values());
  }

  async findByVendor(vendorId: string): Promise<any[]> {
    return Array.from(this.videos.values()).filter(v => v.vendorId === vendorId);
  }

  async findOne(id: string): Promise<any> {
    return this.videos.get(id);
  }

  async updateStatus(id: string, status: string, outputUrl?: string): Promise<any> {
    const video = this.videos.get(id);
    if (video) {
      video.status = status;
      if (outputUrl) video.outputUrl = outputUrl;
      video.updatedAt = new Date();
      this.videos.set(id, video);
    }
    return video;
  }
}