import { ObjectType, Field, ID, Int } from '@nestjs/graphql';

@ObjectType()
export class VendorType {
  @Field(() => ID)
  _id: string;

  @Field()
  name: string;

  @Field()
  email: string;

  @Field({ nullable: true })
  phone?: string;

  @Field({ nullable: true })
  businessName?: string;

  @Field({ nullable: true })
  website?: string;

  @Field(() => Int)
  videoCount: number;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

@ObjectType()
export class CreateVendorInput {
  @Field()
  name: string;

  @Field()
  email: string;

  @Field({ nullable: true })
  phone?: string;

  @Field({ nullable: true })
  businessName?: string;

  @Field({ nullable: true })
  website?: string;
}