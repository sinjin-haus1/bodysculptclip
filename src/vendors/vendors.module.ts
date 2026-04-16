import { Module } from '@nestjs/common';
import { VendorsService } from './vendors.service';
import { VendorsResolver } from './vendors.resolver';

@Module({
  providers: [VendorsService, VendorsResolver],
  exports: [VendorsService],
})
export class VendorsModule {}