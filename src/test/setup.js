import '@testing-library/jest-dom';
import { vi } from 'vitest';

window.scrollTo = vi.fn();
window.HTMLElement.prototype.scrollIntoView = vi.fn();
