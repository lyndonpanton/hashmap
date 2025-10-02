

class HashMap {
    /**
     * @constructor
     * @param {Number} capacity 
     * @param {Number} loadFactor 
     */
    constructor() {
        this.capacity = 16;
        this.loadFactor = 0.75;
        this.buckets = [];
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
        /* See how to deal with collisions */
        /* Increase bucket size when hash map reaches load factor */
        let hashCode = this.hash(key);

        this.buckets[hashCode] = {
            key: value
        };
    }

    get(key) {
        let hashCode = this.hash(key);

        if (this.buckets[hashCode]) return this.buckets[hashCode];
        return null;
    }

    has(key) {
        let hashCode = this.hash(key);

        if (this.buckets[hashCode]) return true;
        return false;
    }

    remove(key) {
        let hashCode = this.hash(key);

        if (this.buckets[hashCode]) {
            this.buckets[hashCode] = null;
            return true;
        } else {
            return false;
        }
    }

    length() {
        let total = 0;

        for (let i = 0; i < this.buckets.length; i++) {
            if (this.buckets[i]) total++;
        }

        return total;
    }

    clear() {
        for (let i = 0; i < this.buckets.length; i++) {
            this.buckets[i] = null;
        }
    }

    keys() {
        let keys = [];
        let i = 0;

        for (let [key, value] in this.buckets) {
            keys[i++] = this.hash(key);
        }

        return keys;
    }

    values() {
        let values = [];
        let i = 0;

        for (let [key, value] in this.buckets) {
            values[i++] = value;
        }

        return values;
    }

    entries() {
        let entries = [];
        let i = 0;

        for (let [key, value] in this.buckets) {
            entries[i++] = [key, value];
        }

        return entries;
    }
}

export default HashMap;
