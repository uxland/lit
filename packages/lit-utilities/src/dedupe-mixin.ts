import type {LitElement} from 'lit';

export type Constructor<T = Record<string, unknown>> = new (...args: any[]) => T;

const appliedMixins = new WeakMap<object, unknown>();

const wasApplied = (mixin: unknown, superClass: object): boolean => {
  let current: object | null = superClass;
  while (current) {
    if (appliedMixins.get(current) === mixin) return true;
    current = Object.getPrototypeOf(current);
  }
  return false;
};

/**
 * Applies a mixin only once per class chain: if the base class, or one of its ancestors, already
 * has it, the base class is returned as is.
 */
export function dedupeMixin<T extends Constructor<LitElement>>(mixin: any): (superClass: T) => T {
  return (superClass: T) => {
    if (wasApplied(mixin, superClass)) return superClass;
    const mixed = mixin(superClass);
    appliedMixins.set(mixed, mixin);
    return mixed;
  };
}
