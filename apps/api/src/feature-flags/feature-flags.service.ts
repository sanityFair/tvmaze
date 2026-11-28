import { Injectable } from '@nestjs/common';
import type { FeatureFlagName, FeatureFlags } from '@tvmaze/contracts';
import { BehaviorSubject, type Observable } from 'rxjs';

import { DEFAULT_FLAGS } from './logic/flag-registry.js';

const flags = new BehaviorSubject<FeatureFlags>(DEFAULT_FLAGS);

@Injectable()
export class FeatureFlagsService {
  get(): FeatureFlags {
    return flags.value;
  }

  changes(): Observable<FeatureFlags> {
    return flags.asObservable();
  }

  set<Name extends FeatureFlagName>(name: Name, value: FeatureFlags[Name]): FeatureFlags {
    if (flags.value[name] === value) return flags.value;

    const next = { ...flags.value };
    next[name] = value;
    flags.next(next);
    return next;
  }

  reset(name: FeatureFlagName): FeatureFlags {
    return this.set(name, DEFAULT_FLAGS[name]);
  }
}
