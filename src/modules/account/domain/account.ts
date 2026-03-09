interface AccountProps {
  id: string;
  name: string;
  balance: number;
}

export class Account {
  constructor(private readonly props: AccountProps) {}

  static create(props: AccountProps) {
    return new Account(props);
  }

  getProps() {
    return Object.freeze(this.props);
  }
}
