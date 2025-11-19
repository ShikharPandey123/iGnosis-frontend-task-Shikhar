import { expect, beforeAll, afterEach, afterAll } from 'vitest'
import * as matchers from '@testing-library/jest-dom/matchers'
import { server } from './src/mocks/server'

const jestDomMatchers = (matchers as any)?.default ?? matchers
expect.extend(jestDomMatchers)

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())
