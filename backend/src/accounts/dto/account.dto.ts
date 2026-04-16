import { ObjectType, Field, ID, Int } from '@nestjs/graphql';

@ObjectType()
export class AccountType {
  @Field(() => ID)
  _id: string;

  @Field()
  vendorId: string;

  @Field(() => Int)
  videosThisMonth: number;

  @Field(() => Int)
  totalVideos: number;

  @Field()
  subscriptionTier: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}