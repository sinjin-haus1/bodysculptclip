import { ObjectType, Field, ID, Int } from '@nestjs/graphql';

export enum VideoStyle {
  SLIMMING = 'SLIMMING',
  TONING = 'TONING',
  SCULPTING = 'SCULPTING',
  TRANSFORMATION = 'TRANSFORMATION',
  WELLNESS = 'WELLNESS',
}

@ObjectType()
export class VideoType {
  @Field(() => ID)
  _id: string;

  @Field()
  vendorId: string;

  @Field()
  beforeImageUrl: string;

  @Field({ nullable: true })
  afterImageUrl?: string;

  @Field(() => VideoStyle)
  style: VideoStyle;

  @Field()
  status: string;

  @Field({ nullable: true })
  outputUrl?: string;

  @Field(() => Int)
  views: number;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

@ObjectType()
export class CreateVideoInput {
  @Field()
  vendorId: string;

  @Field()
  beforeImageUrl: string;

  @Field({ nullable: true })
  afterImageUrl?: string;

  @Field(() => VideoStyle)
  style: VideoStyle;
}