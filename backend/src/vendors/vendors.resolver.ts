import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { VendorsService } from './vendors.service';
import { VendorType, CreateVendorInput } from './dto/vendor.dto';

@Resolver(() => VendorType)
export class VendorsResolver {
  constructor(private vendorsService: VendorsService) {}

  @Query(() => [VendorType])
  async vendors(): Promise<VendorType[]> {
    return this.vendorsService.findAll();
  }

  @Query(() => VendorType, { nullable: true })
  async vendor(@Args('id') id: string): Promise<VendorType> {
    return this.vendorsService.findOne(id);
  }

  @Mutation(() => VendorType)
  async createVendor(@Args('input') input: CreateVendorInput): Promise<VendorType> {
    return this.vendorsService.create(input);
  }
}