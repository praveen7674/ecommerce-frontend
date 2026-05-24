/**
 * @typedef {Object} Product
 * @property {string} id
 * @property {string} slug
 * @property {string} name
 * @property {string} description
 * @property {number} price
 * @property {number | null} compareAtPrice
 * @property {string} category
 * @property {string} brand
 * @property {number} rating
 * @property {number} reviewCount
 * @property {number} stock
 * @property {string} image
 * @property {string[]} images
 * @property {string[]} tags
 * @property {boolean} featured
 * @property {string} createdAt
 */

/**
 * @typedef {Object} CartItem
 * @property {string} productId
 * @property {string} slug
 * @property {string} name
 * @property {number} price
 * @property {string} image
 * @property {number} quantity
 */

export {};
