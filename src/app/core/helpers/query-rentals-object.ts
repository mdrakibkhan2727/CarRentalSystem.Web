export class QueryRentalsObject {
  constructor(
    public SearchTerm: string = '',
    public SortBy: string = 'FullName',
    public IsDescending: boolean = true,
    public PageNumber: number = 1,
    public PageSize: number = 10
  ) { }
}
