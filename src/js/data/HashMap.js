

class HashMap {
    /**
     * @constructor
     * @param {Number} capacity 
     * @param {Number} loadFactory 
     */
    constructor(capacity, loadFactory) {
        this.capacity = capacity;
        this.loadFactory = loadFactory;
    }

    /**
     * 
     * @param {string} key 
     * @returns {string}
     */
    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;

        for (let i = 0; i < key.length; i++) {
            hashCode = ((primeNumber * hashCode) + key.charCodeAt(i)) % 16;
        }

        return hashCode;
    }

    set(key, value) {

    }

    get(key) {

    }

    has(key) {

    }

    remove(key) {

    }

    length() {

    }

    clear() {

    }

    keys() {

    }

    values() {

    }

    entries() {

    }
}

export default HashMap;
