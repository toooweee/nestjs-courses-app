import { Account } from '@modules/account/domain/account';

export interface AccountRepositoryPort {
  save(account: Account): Promise<void>;
  findOne(id: number): Promise<Account | null>;
  findAll(): Promise<Account[]>;
}
