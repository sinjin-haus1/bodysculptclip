import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { VendorsModule } from './vendors/vendors.module';
import { VideosModule } from './videos/videos.module';
import { SocialModule } from './social/social.module';
import { AccountsModule } from './accounts/accounts.module';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: 'schema.gql',
      playground: true,
      introspection: true,
    }),
    VendorsModule,
    VideosModule,
    SocialModule,
    AccountsModule,
  ],
})
export class AppModule {}