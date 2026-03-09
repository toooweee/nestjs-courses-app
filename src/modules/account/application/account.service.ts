import { Inject, Injectable } from '@nestjs/common';
import type { AccountRepositoryPort } from '@modules/account/application/account.repository.port';
import { ACCOUNTS_REPOSITORY } from '@modules/account/di-tokens';
import { CreateAccountCommand } from '@modules/account/application/dto/create-account.command';
import { Account } from '@modules/account/domain/account';

@Injectable()
export class AccountService {
  constructor(
    @Inject(ACCOUNTS_REPOSITORY)
    private readonly accountsRepository: AccountRepositoryPort,
  ) {}

  async create(command: CreateAccountCommand) {
    const id = crypto.randomUUID();
    const { name, balance } = command;
    const account = Account.create({ id, name, balance });
    await this.accountsRepository.save(account);
    return id;
  }
}
