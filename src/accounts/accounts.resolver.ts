import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { AccountsService } from './accounts.service';
import { AccountType } from './dto/account.dto';

@Resolver(() => AccountType)
export class AccountsResolver {
  constructor(private accountsService: AccountsService) {}

  @Query(() => AccountType, { nullable: true })
  async account(@Args('vendorId') vendorId: string): Promise<AccountType> {
    return this.accountsService.findByVendor(vendorId);
  }

  @Mutation(() => AccountType)
  async createAccount(@Args('vendorId') vendorId: string): Promise<AccountType> {
    return this.accountsService.create(vendorId);
  }
}