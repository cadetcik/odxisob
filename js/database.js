/**
 * RAQA — Ma'lumotlar bazasi (localStorage)
 */
const DB_KEYS = {
    AMMO: 'raqa_ammo_types',
    TRANSPORT: 'raqa_transport_types',
    VERSION: 'raqa_db_version'
};

const DB_VERSION = 4;

/**
 * Default o'q-dori. O'lchamlar — bitta yashik, santimetr.
 * (Manba raqamlar millimetr edi: 488×350×163 mm = 48.8×35×16.3 sm.)
 * weight — bitta to'la yashik og'irligi, kg.
 * boxCapacity — bitta yashikdagi o'q-dori soni.
 */
const DEFAULT_AMMO = [
    { id: 1,  name: '5.45×39 mm (Avtomat)',   length: 48.8, width: 35, height: 16.3, weight: 30, boxCapacity: 2160, isDefault: true },
    { id: 2,  name: '7.62×39 mm (AK-47/AKM)', length: 48.8, width: 35, height: 16.3, weight: 31, boxCapacity: 1400, isDefault: true },
    { id: 3,  name: '7.62×54R mm (SVD/PKM)',  length: 48.8, width: 35, height: 16.3, weight: 29, boxCapacity: 880,  isDefault: true },
    { id: 4,  name: '12.7×108 mm (Yirik kalibr)', length: 49, width: 35, height: 21, weight: 35, boxCapacity: 170, isDefault: true },
    { id: 5,  name: '14.5×114 mm (KPVT/KPV)', length: 52, width: 36, height: 26, weight: 36, boxCapacity: 84,   isDefault: true }
];

/** Default transport. fuelPer100 — o'rtacha sarf, litr / 100 km. */
const DEFAULT_TRANSPORT = [
    { id: 10, name: 'ZIL-130',                  length: 375, width: 232, height: 50, maxWeight: 4000,  fuelPer100: 31, isDefault: true },
    { id: 11, name: 'Ural-4320',                length: 450, width: 242, height: 70, maxWeight: 7000,  fuelPer100: 40, isDefault: true },
    { id: 12, name: 'KamAZ-5320',               length: 520, width: 232, height: 60, maxWeight: 8000,  fuelPer100: 25, isDefault: true },
    { id: 13, name: 'KamAZ-5511 (Samosval)',    length: 410, width: 220, height: 80, maxWeight: 10000, fuelPer100: 30, isDefault: true },
    { id: 14, name: 'KamAZ-5410 (Tyagach)',     length: 420, width: 232, height: 60, maxWeight: 6000,  fuelPer100: 33, isDefault: true }
];

const Database = {
    init() {
        if (!localStorage.getItem(DB_KEYS.AMMO)) {
            this._save(DB_KEYS.AMMO, DEFAULT_AMMO);
        }
        if (!localStorage.getItem(DB_KEYS.TRANSPORT)) {
            this._save(DB_KEYS.TRANSPORT, DEFAULT_TRANSPORT);
        }

        // Standart yozuvlar har safar yangilanadi (o'lcham tuzatishlari kiradi),
        // foydalanuvchi qo'shgan yozuvlar saqlanadi.
        this._ensureDefaults();
        localStorage.setItem(DB_KEYS.VERSION, String(DB_VERSION));
    },

    _ensureDefaults() {
        const ammo = this.getAmmoTypes();
        const transport = this.getTransportTypes();

        const customAmmo = ammo.filter(a => !a.isDefault);
        const customTransport = transport.filter(t => !t.isDefault);
        
        const newAmmo = [...DEFAULT_AMMO, ...customAmmo];
        const newTransport = [...DEFAULT_TRANSPORT, ...customTransport];
        
        this._save(DB_KEYS.AMMO, newAmmo);
        this._save(DB_KEYS.TRANSPORT, newTransport);
    },

    _save(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    },

    _load(key) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : [];
        } catch {
            return [];
        }
    },

    getAmmoTypes() {
        return this._load(DB_KEYS.AMMO);
    },

    addAmmo(item) {
        const list = this.getAmmoTypes();
        const newItem = {
            id: Date.now(),
            name: item.name.trim(),
            length: parseFloat(item.length),
            width: parseFloat(item.width),
            height: parseFloat(item.height),
            weight: parseFloat(item.weight),
            boxCapacity: parseInt(item.boxCapacity) || 0,
            isDefault: false,
            createdAt: new Date().toISOString()
        };
        list.push(newItem);
        this._save(DB_KEYS.AMMO, list);
        return newItem;
    },

    deleteAmmo(id) {
        const list = this.getAmmoTypes();
        const item = list.find(a => a.id === id);
        if (!item || item.isDefault) return false;
        this._save(DB_KEYS.AMMO, list.filter(a => a.id !== id));
        return true;
    },

    getTransportTypes() {
        return this._load(DB_KEYS.TRANSPORT);
    },

    addTransport(item) {
        const list = this.getTransportTypes();
        const newItem = {
            id: Date.now(),
            name: item.name.trim(),
            length: parseFloat(item.length),
            width: parseFloat(item.width),
            height: parseFloat(item.height),
            maxWeight: parseFloat(item.maxWeight),
            fuelPer100: parseFloat(item.fuelPer100) || 0,
            isDefault: false,
            createdAt: new Date().toISOString()
        };
        list.push(newItem);
        this._save(DB_KEYS.TRANSPORT, list);
        return newItem;
    },

    deleteTransport(id) {
        const list = this.getTransportTypes();
        const item = list.find(t => t.id === id);
        if (!item || item.isDefault) return false;
        this._save(DB_KEYS.TRANSPORT, list.filter(t => t.id !== id));
        return true;
    },

    resetToDefaults() {
        this._save(DB_KEYS.AMMO, [...DEFAULT_AMMO]);
        this._save(DB_KEYS.TRANSPORT, [...DEFAULT_TRANSPORT]);
    },

    getStats() {
        const ammo = this.getAmmoTypes();
        const transport = this.getTransportTypes();
        return {
            ammoTotal: ammo.length,
            ammoCustom: ammo.filter(a => !a.isDefault).length,
            transportTotal: transport.length,
            transportCustom: transport.filter(t => !t.isDefault).length
        };
    }
};