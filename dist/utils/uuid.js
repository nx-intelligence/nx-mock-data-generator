"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.randomDate = exports.randomString = exports.randomBoolean = exports.randomFloat = exports.randomInt = exports.generateUUID = void 0;
/**
 * Generate a UUID v4 string
 */
function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}
exports.generateUUID = generateUUID;
/**
 * Generate a random integer between min and max (inclusive)
 */
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
exports.randomInt = randomInt;
/**
 * Generate a random number between min and max
 */
function randomFloat(min, max) {
    return Math.random() * (max - min) + min;
}
exports.randomFloat = randomFloat;
/**
 * Generate a random boolean
 */
function randomBoolean() {
    return Math.random() < 0.5;
}
exports.randomBoolean = randomBoolean;
/**
 * Generate a random string of specified length
 */
function randomString(length = 10) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}
exports.randomString = randomString;
/**
 * Generate a random date between start and end dates
 */
function randomDate(startDate, endDate) {
    const start = startDate ? new Date(startDate) : new Date('2020-01-01');
    const end = endDate ? new Date(endDate) : new Date();
    const startTime = start.getTime();
    const endTime = end.getTime();
    const randomTime = startTime + Math.random() * (endTime - startTime);
    return new Date(randomTime);
}
exports.randomDate = randomDate;
//# sourceMappingURL=uuid.js.map