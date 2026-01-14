import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'order'
})
export class OrderPipe implements PipeTransform {

  transform(array: any[], field: string, order: 'asc' | 'desc' | ''): any[] {

    // si no hay orden, devolvemos el arreglo tal cual
    if (!order || !array) {
      return array;
    }

    return [...array].sort((a, b) => {
      const valueA = a[field].toLowerCase();
      const valueB = b[field].toLowerCase();

      if (order === 'asc') {
        return valueA > valueB ? 1 : -1;
      } else {
        return valueA < valueB ? 1 : -1;
      }
    });
  }
}
