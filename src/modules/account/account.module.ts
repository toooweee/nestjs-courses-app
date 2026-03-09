import { Module } from '@nestjs/common';
import { AccountController } from '@modules/account/presentation/account.controller';
import { AccountService } from '@modules/account/application/account.service';
import { AccountInMemoryRepository } from '@modules/account/infra/account.in-memory.repository';
import { ACCOUNTS_REPOSITORY } from '@modules/account/di-tokens';

@Module({
  controllers: [AccountController],
  providers: [
    AccountService,
    {
      provide: ACCOUNTS_REPOSITORY,
      useClass: AccountInMemoryRepository,
    },
  ],
})
export class AccountModule {}
