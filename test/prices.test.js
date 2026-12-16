import test from 'node:test';
import assert from 'node:assert';
import { total, formatUSD } from '../src/prices.js';
test('total', () => assert.equal(total([{ price: 100, qty: 3 }]), 300));
test('format', () => assert.equal(formatUSD(1234), '$12.34'));
