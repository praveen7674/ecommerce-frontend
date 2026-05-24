/**
 * Plugin-friendly widget registry — widgets register independently.
 * Dynamic imports enable code splitting per widget.
 */

const registry = new Map();

export function registerWidget(definition) {
  registry.set(definition.type, definition);
}

export function getWidget(type) {
  return registry.get(type);
}

export function getAllWidgets() {
  return Array.from(registry.values());
}

export function getMarketplaceWidgets(permissionChecker) {
  return getAllWidgets().filter((w) => !w.permission || permissionChecker(w.permission));
}
