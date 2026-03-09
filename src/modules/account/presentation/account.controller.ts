import { Body, Controller, Post } from '@nestjs/common';
import { CreateAccountDto } from '@modules/account/presentation/dto/dto';
import { AccountService } from '@modules/account/application/account.service';
import { CreateAccountCommand } from '@modules/account/application/dto/create-account.command';

@Controller('account')
export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  @Post()
  async create(@Body() dto: CreateAccountDto) {
    return this.accountService.create(
      new CreateAccountCommand(dto.name, dto.balance),
    );
  }
}
