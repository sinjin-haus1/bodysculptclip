import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { SocialService } from './social.service';
import { SocialAccountType, CreateSocialAccountInput } from './dto/social.dto';

@Resolver(() => SocialAccountType)
export class SocialResolver {
  constructor(private socialService: SocialService) {}

  @Query(() => [SocialAccountType])
  async socialAccounts(@Args('vendorId') vendorId: string): Promise<SocialAccountType[]> {
    return this.socialService.findByVendor(vendorId);
  }

  @Mutation(() => SocialAccountType)
  async connectSocialAccount(@Args('input') input: CreateSocialAccountInput): Promise<SocialAccountType> {
    return this.socialService.createAccount(input);
  }

  @Mutation(() => String)
  async postVideoToSocial(
    @Args('accountId') accountId: string,
    @Args('videoUrl') videoUrl: string,
    @Args('caption') caption: string,
  ): Promise<string> {
    const result = await this.socialService.postVideo(accountId, videoUrl, caption);
    return result.platformPostUrl;
  }
}