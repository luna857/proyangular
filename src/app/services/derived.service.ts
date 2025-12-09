import { Injectable } from '@angular/core';
import { BaseService } from './base.service';

@Injectable({ providedIn: 'root' })
export class DerivedService extends BaseService {
  override getName() { return "DerivedService"; }
}
