import { ObjectType, Field, ID, Int } from '@nestjs/graphql';

export enum SocialPlatform {
  TIKTOK = 'TIKTOK',
  INSTAGRAM = 'INSTAGRAM',
  YOUTUBE = 'YOUTUBE',
}

@ObjectType()
export class SocialAccountType {
  @Field(() => ID)
  _id: string;

  @Field()
  vendorId: string;

  @Field(() => SocialPlatform)
  platform: SocialPlatform;

  @Field({ nullable: true })
  accessToken?: string;

  @Field({ nullable: true })
  refreshToken?: string;

  @Field({ nullable: true })
  accountName?: string;

  @Field({ nullable: true })
  accountId?: string;

  @Field(() => Boolean)
  isActive: boolean;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

@ObjectType()
export class CreateSocialAccountInput {
  @Field()
  vendorId: string;

  @Field(() => SocialPlatform)
  platform: SocialPlatform;
}