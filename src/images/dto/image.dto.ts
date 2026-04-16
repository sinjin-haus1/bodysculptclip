import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';

export enum ImageType {
  BEFORE = 'BEFORE',
  AFTER = 'AFTER',
}

registerEnumType(ImageType, { name: 'ImageType' });

@ObjectType()
export class UploadedImageType {
  @Field(() => ID)
  _id: string;

  @Field()
  url: string;

  @Field()
  publicId: string;

  @Field({ nullable: true })
  transformationId?: string;

  @Field(() => ImageType)
  imageType: ImageType;

  @Field({ nullable: true })
  vendorId?: string;

  @Field()
  createdAt: Date;
}

@ObjectType()
export class ImageUploadResult {
  @Field(() => [UploadedImageType])
  images: UploadedImageType[];

  @Field()
  success: boolean;

  @Field({ nullable: true })
  message?: string;
}

@ObjectType()
export class BeforeAfterPair {
  @Field(() => UploadedImageType)
  beforeImage: UploadedImageType;

  @Field(() => UploadedImageType)
  afterImage: UploadedImageType;
}
