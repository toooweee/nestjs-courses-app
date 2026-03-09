import { Module } from '@nestjs/common';
import { AccountModule } from '@modules/account/account.module';
import { SnapshotModule } from '@modules/snapshot/snapshot.module';

@Module({
  imports: [AccountModule, SnapshotModule],
})
export class AppModule {}
