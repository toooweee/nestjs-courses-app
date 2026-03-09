export class CreateAccountCommand {
  constructor(
    public readonly name: string,
    public readonly balance: number,
  ) {}
}
