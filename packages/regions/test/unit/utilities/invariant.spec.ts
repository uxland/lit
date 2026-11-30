import {expect} from '@open-wc/testing';
import {invariant} from '../../../src/utilities/invariant.js';

describe('invariant', () => {
  it('does nothing when the condition holds', () => {
    expect(() => invariant(true, 'boom')).not.to.throw();
    expect(() => invariant(() => 1, 'boom')).not.to.throw();
  });

  it('throws the message when the condition fails', () => {
    expect(() => invariant(false, 'boom')).to.throw('boom');
    expect(() => invariant(() => null, 'boom')).to.throw('boom');
  });
});
