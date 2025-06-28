export class QueryRentalsObject {
  constructor(
    public FullName: string = '',
    public SortBy: string = 'FullName',
    public IsDescending: boolean = true,
    public PageNumber: number = 1,
    public PageSize: number = 10
  ) { }
}
