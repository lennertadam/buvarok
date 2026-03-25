import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'diverfilter',
  standalone: true
})
export class DiverfilterPipe implements PipeTransform {

  transform(divers: any[], filter: string | null): any {
    if (!divers||!filter) {
      return divers
    }
    return divers.filter(diver=>
      diver.name.toLowercase().includes(filter.toLowerCase()))
  }

}
