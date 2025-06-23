import { Pipe, PipeTransform } from '@angular/core';
import { DatePipe } from '@angular/common';

@Pipe({
  name: 'customDate'
})
export class DateFormatPipe implements PipeTransform {
  transform(value: string | Date, format: string = 'mediumDate'): string {
    const datePipe = new DatePipe('en-US');
    return datePipe.transform(value, format) || '';
  }
}
