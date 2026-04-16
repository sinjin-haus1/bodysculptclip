import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { VideosService } from './videos.service';
import { VideoType, CreateVideoInput } from './dto/video.dto';

@Resolver(() => VideoType)
export class VideosResolver {
  constructor(private videosService: VideosService) {}

  @Query(() => [VideoType])
  async videos(): Promise<VideoType[]> {
    return this.videosService.findAll();
  }

  @Query(() => [VideoType])
  async videosByVendor(@Args('vendorId') vendorId: string): Promise<VideoType[]> {
    return this.videosService.findByVendor(vendorId);
  }

  @Query(() => VideoType, { nullable: true })
  async video(@Args('id') id: string): Promise<VideoType> {
    return this.videosService.findOne(id);
  }

  @Mutation(() => VideoType)
  async createVideo(@Args('input') input: CreateVideoInput): Promise<VideoType> {
    return this.videosService.create(input);
  }

  @Mutation(() => VideoType)
  async updateVideoStatus(
    @Args('id') id: string,
    @Args('status') status: string,
    @Args('outputUrl', { nullable: true }) outputUrl?: string,
  ): Promise<VideoType> {
    return this.videosService.updateStatus(id, status, outputUrl);
  }
}