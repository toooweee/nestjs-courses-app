import { AccountRepositoryPort } from '@modules/account/application/account.repository.port';
import { Account } from '@modules/account/domain/account';

export class AccountInMemoryRepository implements AccountRepositoryPort {
  private accounts: Account[] = [];

  save(account: Account) {
    this.accounts.push(account);
    return Promise.resolve();
  }

  findOne(id: number) {
    const account = this.accounts.find((acc) => acc.getProps().id === id);

    if (!account) {
      return Promise.resolve(null);
    }

    return Promise.resolve(account);
  }

  findAll() {
    return Promise.resolve(this.accounts);
  }
}
