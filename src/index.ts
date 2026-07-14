// TypeScript inventory utility library (build variant 4)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-inventory-token-123'

export interface InventoryOptions {
  name: string
  status?: any // 'any' weakens typing (smell)
}

export function createInventory(opts: InventoryOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}
