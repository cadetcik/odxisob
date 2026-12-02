/**
 * RAQA — Asosiy ilova mantiq (To'liq tuzatilgan versiya)
 */

const lang = {
    uz: {
        appTitle: "O'q Dorilarni Tashish va Eshelonlashtirish",
        labelAmmo: "O'q-dorilar",
        labelSelectAmmo: "Oq dori tanlash",
        labelNewAmmo: "Yangi oq dori qo'shish",
        labelNoAmmo: "Hozircha oq-dori tanlanmagan",
        labelTransport: "Transport vositalari",
        labelSelectTrans: "Transport tanlash",
        labelNewTrans: "Yangi transport qo'shish",
        labelNoTrans: "Hozircha transport tanlanmagan",
        labelDist: "Masofa (km)",
        labelSpeed: "Tezlik (km/h)",
        labelCalc: "HISOBLASH",
        labelWelcome: "Assalomu alaykum! Hush kelibsiz!",
        labelStats: "Marsh Hisobi",
        labelDatabase: "Ma'lumotlar bazasi",
        labelDbAmmo: "O'q-dorilar",
        labelDbTrans: "Transportlar",
        labelDbDefault: "Standart",
        labelDbCustom: "Qo'shilgan",
        labelDbTotal: "Jami bazada",
        modalTitle: "Yangi ma'lumot qo'shish",
        modalSubtext: "Ma'lumotlar bazasiga saqlanadi",
        modalAddAmmo: "Yangi o'q-dori qo'shish",
        modalAddTrans: "Yangi transport qo'shish",
        modalBoxCapacity: "Yashik sig'imi (dona)",
        saveBtn: "Saqlash",
        placeName: "Masalan: Nomi",
        placeLength: "Bo'yi (sm)",
        placeWidth: "Eni (sm)",
        placeHeight: "Balandligi (sm)",
        placeWeight: "Vazni (kg)",
        placeMaxWeight: "Yuk ko'tarish (kg)",
        toastAmmoAdded: "O'q-dori bazaga qo'shildi!",
        toastTransAdded: "Transport bazaga qo'shildi!",
        toastDeleted: "Ma'lumot o'chirildi",
        toastCantDelete: "Standart ma'lumotni o'chirib bo'lmaydi",
        toastSelectBoth: "Kamida bitta o'q-dori va transport tanlang!",
        toastInvalid: "Barcha maydonlarni to'ldiring",
        confirmDelete: "Rostdan ham o'chirmoqchimisiz?",
        historyTitle: "Hisobot tarixi",
        historyEmpty: "Hali hisobotlar mavjud emas",
        historyTotal: "Jami",
        historyClear: "Barchasini o'chirish",
        historyClearConfirm: "Barcha hisobotlarni o'chirmoqchimisiz?",
        historyCleared: "Barcha hisobotlar o'chirildi",
        labelTotalTrips: "Jami qatnovlar",
        labelTotalTime: "Umumiy vaqt",
        labelVehiclesUsed: "Ishlatilgan transport",
        labelWeight: "Og'irlik",
        labelVolume: "Hajm",
        labelLoaded: "Yuklangan",
        labelReserve: "Zahira",
        labelFull: "To'la",
        labelPartial: "Qisman to'lgan",
        labelEmpty: "Bo'sh",
        labelRemaining: "Qolgan",
        labelBoxes: "Yashiklar",
        labelOneWay: "Borish",
        labelRoundTrip: "Borish-qaytish",
        labelTotalTimeDetail: "Umumiy vaqt",
        labelTrips: "qatnov",
        labelHours: "soat",
        labelMinutes: "daqiqa",
        labelDays: "kun",
        labelPerTrip: "1 qatnov vaqti",
        labelFits: "Sig'adi",
        labelNotFit: "Sig'maydi",
        labelRecommend: "Tavsiya etilgan transport",
        labelBedWeight: "Bort og'irlik bo'yicha",
        labelBedVolume: "Bort hajm bo'yicha",
        labelOneTrip: "Bir qatnov (birga)",
        labelFuel: "Yoqilg'i",
        labelFuelTotal: "Jami yoqilg'i",
        labelFuelRate: "O'rtacha sarf (l/100 km)",
        labelVehicleTrips: "Mashina qatnovlari",
        labelGoTime: "Borish vaqti",
        labelWaveFuel: "Shu qatnov yoqilg'isi",
        placeFuel: "Yoqilg'i (l/100 km)"
    },
    ru: {
        appTitle: "Перевозка и Эшелонирование Боеприпасов",
        labelAmmo: "Боеприпасы",
        labelSelectAmmo: "Выбрать боеприпас",
        labelNewAmmo: "Добавить боеприпас",
        labelNoAmmo: "Боеприпасы не выбраны",
        labelTransport: "Транспортные средства",
        labelSelectTrans: "Выбрать транспорт",
        labelNewTrans: "Добавить транспорт",
        labelNoTrans: "Транспорт не выбран",
        labelDist: "Расстояние (км)",
        labelSpeed: "Скорость (км/ч)",
        labelCalc: "РАСЧЕТ",
        labelWelcome: "Ассаламу алейкум! Добро пожаловать!",
        labelStats: "Маршрутный расчет",
        labelDatabase: "База данных",
        labelDbAmmo: "Боеприпасы",
        labelDbTrans: "Транспорт",
        labelDbDefault: "Стандарт",
        labelDbCustom: "Добавлено",
        labelDbTotal: "Всего в базе",
        modalTitle: "Добавить данные",
        modalSubtext: "Сохраняется в базу данных",
        modalAddAmmo: "Добавить боеприпас",
        modalAddTrans: "Добавить транспорт",
        modalBoxCapacity: "Вместимость ящика (шт)",
        saveBtn: "Сохранить",
        placeName: "Пример: Название",
        placeLength: "Длина (см)",
        placeWidth: "Ширина (см)",
        placeHeight: "Высота (см)",
        placeWeight: "Вес (кг)",
        placeMaxWeight: "Грузоподъемность (кг)",
        toastAmmoAdded: "Боеприпас добавлен в базу!",
        toastTransAdded: "Транспорт добавлен в базу!",
        toastDeleted: "Данные удалены",
        toastCantDelete: "Стандартные данные нельзя удалить",
        toastSelectBoth: "Выберите хотя бы один боеприпас и транспорт!",
        toastInvalid: "Заполните все поля",
        confirmDelete: "Вы действительно хотите удалить?",
        historyTitle: "История отчетов",
        historyEmpty: "История отчетов пуста",
        historyTotal: "Всего",
        historyClear: "Очистить все",
        historyClearConfirm: "Вы действительно хотите удалить все отчеты?",
        historyCleared: "Все отчеты удалены",
        labelTotalTrips: "Всего рейсов",
        labelTotalTime: "Общее время",
        labelVehiclesUsed: "Использованный транспорт",
        labelWeight: "Вес",
        labelVolume: "Объем",
        labelLoaded: "Загружено",
        labelReserve: "Резерв",
        labelFull: "Полный",
        labelPartial: "Частично загружен",
        labelEmpty: "Пустой",
        labelRemaining: "Осталось",
        labelBoxes: "Ящики",
        labelOneWay: "Туда",
        labelRoundTrip: "Туда-обратно",
        labelTotalTimeDetail: "Общее время",
        labelTrips: "рейс",
        labelHours: "ч",
        labelMinutes: "мин",
        labelDays: "дн",
        labelPerTrip: "Время 1 рейса",
        labelFits: "Помещается",
        labelNotFit: "Не помещается",
        labelRecommend: "Рекомендуемый транспорт",
        labelBedWeight: "Кузов по весу",
        labelBedVolume: "Кузов по объему",
        labelOneTrip: "Один рейс (вместе)",
        labelFuel: "Топливо",
        labelFuelTotal: "Всего топлива",
        labelFuelRate: "Средний расход (л/100 км)",
        labelVehicleTrips: "Рейсы машин",
        labelGoTime: "Время туда",
        labelWaveFuel: "Топливо рейса",
        placeFuel: "Топливо (л/100 км)"
    }
};

let state = {
    ammoTypes: [],
    transportTypes: [],
    selectedAmmo: [],
    selectedTrans: [],
    isDark: false,
    isUz: false,
    activeDbTab: 'ammo',
    dbPanelVisible: true
};

let modalType = '';
let reportHistory = [];
let historyVisible = false;
let dbModalVisible = false;

function t() {
    return state.isUz ? lang.uz : lang.ru;
}

function loadFromDatabase() {
    state.ammoTypes = Database.getAmmoTypes();
    state.transportTypes = Database.getTransportTypes();
}

function showToast(message, type) {
    if (type === undefined) type = 'success';
    const container = document.getElementById('toastContainer');
    const colors = {
        success: 'bg-green-600',
        error: 'bg-red-600',
        info: 'bg-blue-600'
    };
    const toast = document.createElement('div');
    toast.className = 'toast ' + (colors[type] || colors.success) + ' text-white px-4 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2';
    toast.innerHTML = '<i class="fas fa-' + (type === 'error' ? 'exclamation-circle' : 'check-circle') + '"></i> ' + message;
    container.appendChild(toast);
    setTimeout(function() {
        toast.classList.add('toast-out');
        setTimeout(function() { toast.remove(); }, 300);
    }, 3000);
}

function renderUI() {
    renderSelectedAmmo();
    renderSelectedTrans();
    renderDropdowns();
    renderDatabasePanel();
    translateUI();
    updateHistoryBadge();
    if (dbModalVisible) renderDbModalContent();
}

function filterAmmoList() {
    var search = document.getElementById('ammoSearch').value.toLowerCase().trim();
    var container = document.getElementById('ammoListContainer');
    var items = container.querySelectorAll('.dropdown-item');
    items.forEach(function(item) {
        var text = item.textContent.toLowerCase();
        item.style.display = text.indexOf(search) !== -1 ? 'flex' : 'none';
    });
}

function filterTransList() {
    var search = document.getElementById('transSearch').value.toLowerCase().trim();
    var container = document.getElementById('transListContainer');
    var items = container.querySelectorAll('.dropdown-item');
    items.forEach(function(item) {
        var text = item.textContent.toLowerCase();
        item.style.display = text.indexOf(search) !== -1 ? 'flex' : 'none';
    });
}

function renderSelectedAmmo() {
    var list = document.getElementById('selectedAmmoList');
    var emptyMsg = document.getElementById('emptyAmmoMsg');
    var countBadge = document.getElementById('ammoCount');

    list.innerHTML = '';
    if (state.selectedAmmo.length === 0) {
        list.appendChild(emptyMsg);
        countBadge.textContent = '0';
    } else {
        countBadge.textContent = state.selectedAmmo.length;
        state.selectedAmmo.forEach(function(item, index) {
            var ammo = state.ammoTypes.find(function(a) { return a.id === item.typeId; });
            if (!ammo) return;
            
            var boxCount = Math.max(0, Math.ceil(item.count / (ammo.boxCapacity || 1)));
            var label = state.isUz ? 'quti' : 'ящ';
            
            var div = document.createElement('div');
            div.className = 'selected-item flex items-center justify-between bg-white dark:bg-gray-700 rounded-lg shadow-sm border dark:border-gray-600 fade-in';
            div.innerHTML = 
                '<div class="flex-1 pr-1 min-w-0">' +
                    '<span class="font-semibold block truncate item-name">' + ammo.name + '</span>' +
                    '<div class="flex items-center gap-1.5 mt-0.5 flex-wrap">' +
                        '<input type="number" min="0" value="' + item.count + '" onchange="updateAmmoCount(' + index + ', this.value)" class="w-12 bg-gray-50 dark:bg-gray-800 rounded text-center text-xs border dark:border-gray-500 focus:ring-2 focus:ring-green-500 outline-none p-0.5 text-gray-900 dark:text-white">' +
                        '<span class="text-[10px] text-gray-400">' + (state.isUz ? 'dona' : 'шт') + '</span>' +
                        '<span class="text-[10px] text-green-400 ml-1">→ ' + boxCount + ' ' + label + '</span>' +
                    '</div>' +
                '</div>' +
                '<button onclick="removeAmmo(' + index + ')" class="text-red-500 hover:text-red-700 hover:bg-red-100 dark:hover:bg-red-900/30 p-1 rounded-full transition shrink-0">' +
                    '<i class="fas fa-trash-alt text-xs"></i>' +
                '</button>';
            list.appendChild(div);
        });
    }
}

function renderSelectedTrans() {
    var transList = document.getElementById('selectedTransList');
    var emptyTrans = document.getElementById('emptyTransMsg');
    var transBadge = document.getElementById('transCount');

    transList.innerHTML = '';
    if (state.selectedTrans.length === 0) {
        transList.appendChild(emptyTrans);
        transBadge.textContent = '0';
    } else {
        transBadge.textContent = state.selectedTrans.length;
        state.selectedTrans.forEach(function(item, index) {
            var tr = state.transportTypes.find(function(t) { return t.id === item.typeId; });
            if (!tr) return;
            var fitLine = transportFitPreview(tr, item.count || 1);
            var div = document.createElement('div');
            div.className = 'selected-item selected-item-trans flex items-center justify-between bg-white dark:bg-gray-700 rounded-lg shadow-sm border dark:border-gray-600 fade-in';
            div.innerHTML = 
                '<div class="flex-1 pr-1 min-w-0">' +
                    '<span class="font-semibold block truncate text-xs item-name">' +
                        '<i class="fas fa-truck text-orange-500 text-[10px] mr-0.5"></i>' + tr.name +
                    '</span>' +
                    '<div class="flex items-center gap-1.5 mt-0.5">' +
                        '<input type="number" min="1" value="' + item.count + '" onchange="updateTransCount(' + index + ', this.value)" class="w-12 bg-gray-50 dark:bg-gray-800 rounded text-center text-xs border dark:border-gray-500 focus:ring-2 focus:ring-orange-500 outline-none p-0.5 text-gray-900 dark:text-white">' +
                        '<span class="text-[10px] text-gray-400">' + (state.isUz ? 'dona' : 'шт') + '</span>' +
                    '</div>' +
                    (fitLine ? '<div class="text-[10px] mt-0.5 leading-tight ' + (fitLine.fits ? 'text-green-500' : 'text-red-400') + '">' + fitLine.text + '</div>' : '') +
                '</div>' +
                '<button onclick="removeTrans(' + index + ')" class="text-red-500 hover:text-red-700 hover:bg-red-100 dark:hover:bg-red-900/30 p-1 rounded-full transition shrink-0">' +
                    '<i class="fas fa-trash-alt text-xs"></i>' +
                '</button>';
            transList.appendChild(div);
        });
    }
}

function renderDropdowns() {
    var ammoC = document.getElementById('ammoListContainer');
    ammoC.innerHTML = '';
    state.ammoTypes.forEach(function(a) {
        var btn = document.createElement('button');
        btn.className = 'dropdown-item w-full text-left flex justify-between items-center';
        btn.innerHTML = 
            '<span class="font-medium text-xs item-name">' + a.name + '</span>' +
            '<span class="text-[10px] text-gray-500 dark:text-gray-400">' + (a.boxCapacity || 0) + ' ' + (state.isUz ? 'dona/quti' : 'шт/ящ') + '</span>';
        btn.onclick = function() { selectAmmo(a.id); };
        ammoC.appendChild(btn);
    });

    var transC = document.getElementById('transListContainer');
    transC.innerHTML = '';
    state.transportTypes.forEach(function(tr) {
        var btn = document.createElement('button');
        btn.className = 'dropdown-item w-full text-left flex justify-between items-center';
        btn.innerHTML = 
            '<span class="font-medium text-xs item-name">' + tr.name + '</span>' +
            '<span class="text-[10px] text-gray-500 dark:text-gray-400">' + tr.maxWeight + ' kg · ' + (tr.fuelPer100 || 0) + ' l</span>';
        btn.onclick = function() { selectTrans(tr.id); };
        transC.appendChild(btn);
    });
}

function toggleDbModal() {
    dbModalVisible = !dbModalVisible;
    var modal = document.getElementById('dbModal');
    
    if (dbModalVisible) {
        loadFromDatabase();
        modal.classList.remove('hidden');
        document.body.classList.add('modal-open');
        renderDbModalContent();
    } else {
        modal.classList.add('hidden');
        document.body.classList.remove('modal-open');
    }
}

function renderDbModalContent() {
    var list = document.getElementById('dbModalList');
    var stats = Database.getStats();
    var tr = t();
    
    document.getElementById('dbModalAmmoCount').textContent = stats.ammoTotal;
    document.getElementById('dbModalTransCount').textContent = stats.transportTotal;
    document.getElementById('dbModalCustomCount').textContent = stats.ammoCustom + stats.transportCustom;
    
    list.innerHTML = '';
    var items = state.activeDbTab === 'ammo' ? state.ammoTypes : state.transportTypes;
    var isAmmo = state.activeDbTab === 'ammo';

    items.forEach(function(item) {
        var info = '';
        if (isAmmo) {
            info = item.length + '×' + item.width + '×' + item.height + ' sm · ' + item.weight + ' kg · ' + (item.boxCapacity || 0) + ' ' + (state.isUz ? 'dona/quti' : 'шт/ящ');
        } else {
            info = item.length + '×' + item.width + '×' + item.height + ' sm · ' + item.maxWeight + ' kg ' + (state.isUz ? 'yuk' : 'груз') + ' · ' + (item.fuelPer100 || 0) + ' l/100 km';
        }

        var row = document.createElement('div');
        row.className = 'db-item flex items-center justify-between rounded-lg border-b border-gray-200 dark:border-gray-700 last:border-0';
        row.innerHTML = 
            '<div class="flex-1 min-w-0 pr-1">' +
                '<div class="flex items-center gap-1">' +
                    '<span class="font-semibold truncate item-name">' + item.name + '</span>' +
                    '<span class="' + (item.isDefault ? 'badge-default' : 'badge-custom') + '">' + (item.isDefault ? tr.labelDbDefault : tr.labelDbCustom) + '</span>' +
                '</div>' +
                '<div class="text-gray-500 dark:text-gray-400 truncate text-[10px]">' + info + '</div>' +
            '</div>' +
            (!item.isDefault ? '<button onclick="deleteFromDbModal(\'' + state.activeDbTab + '\', ' + item.id + ')" class="delete-btn text-red-500 hover:text-red-700 p-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition"><i class="fas fa-trash-alt text-xs"></i></button>' : '');
        list.appendChild(row);
    });
}

function switchDbModalTab(tab) {
    state.activeDbTab = tab;
    var tr = t();
    var stats = Database.getStats();
    
    document.getElementById('dbModalTabAmmo').classList.toggle('active', tab === 'ammo');
    document.getElementById('dbModalTabTrans').classList.toggle('active', tab === 'trans');
    
    document.getElementById('dbModalTabAmmo').innerHTML = tr.labelDbAmmo + ' (<span id="dbModalAmmoCount">' + stats.ammoTotal + '</span>)';
    document.getElementById('dbModalTabTrans').innerHTML = tr.labelDbTrans + ' (<span id="dbModalTransCount">' + stats.transportTotal + '</span>)';
    
    renderDbModalContent();
}

function deleteFromDbModal(type, id) {
    if (!confirm(t().confirmDelete)) return;

    var ok;
    if (type === 'ammo') {
        ok = Database.deleteAmmo(id);
        state.selectedAmmo = state.selectedAmmo.filter(function(s) { return s.typeId !== id; });
    } else {
        ok = Database.deleteTransport(id);
        state.selectedTrans = state.selectedTrans.filter(function(s) { return s.typeId !== id; });
    }

    if (ok) {
        loadFromDatabase();
        showToast(t().toastDeleted);
        renderDbModalContent();
        renderUI();
    } else {
        showToast(t().toastCantDelete, 'error');
    }
}

function selectAmmo(id) {
    if (!state.selectedAmmo.find(function(a) { return a.typeId === id; })) {
        state.selectedAmmo.push({ typeId: id, count: 0 });
        document.getElementById('ammoDropdown').classList.add('hidden');
        document.getElementById('ammoSearch').value = '';
        filterAmmoList();
        renderUI();
    }
}

function selectTrans(id) {
    if (!state.selectedTrans.find(function(a) { return a.typeId === id; })) {
        state.selectedTrans.push({ typeId: id, count: 1 });
        document.getElementById('transDropdown').classList.add('hidden');
        document.getElementById('transSearch').value = '';
        filterTransList();
        renderUI();
    }
}

function updateTransCount(index, val) {
    var count = parseInt(val) || 1;
    if (count < 1) count = 1;
    state.selectedTrans[index].count = count;
    renderSelectedTrans();
}

function updateAmmoCount(index, val) {
    state.selectedAmmo[index].count = parseInt(val) || 0;
    renderSelectedAmmo();
    renderSelectedTrans();
}

function removeAmmo(index) {
    state.selectedAmmo.splice(index, 1);
    renderUI();
}

function removeTrans(index) {
    state.selectedTrans.splice(index, 1);
    renderUI();
    
}
function saveReportToHistory(reportHTML, status, color, timeString, routeInfo, summary) {
    var entry = {
        id: Date.now(),
        timestamp: timeString,
        status: status,
        color: color,
        html: reportHTML,
        route: routeInfo || '',
        summary: summary || {},
        createdAt: new Date().toISOString()
    };
    
    try {
        var saved = localStorage.getItem('raqa_report_history');
        if (saved) {
            reportHistory = JSON.parse(saved);
        }
    } catch (e) {
        reportHistory = [];
    }
    
    reportHistory.push(entry);
    
    if (reportHistory.length > 50) {
        reportHistory = reportHistory.slice(-50);
    }
    
    try {
        localStorage.setItem('raqa_report_history', JSON.stringify(reportHistory));
    } catch (e) {
        console.error('History save error:', e);
    }
    
    updateHistoryBadge();
}

function updateHistoryBadge() {
    try {
        var saved = localStorage.getItem('raqa_report_history');
        if (saved) {
            reportHistory = JSON.parse(saved);
        }
    } catch (e) {
        reportHistory = [];
    }
    
    var count = document.getElementById('historyCount');
    if (count) {
        count.textContent = reportHistory.length;
        count.style.display = reportHistory.length > 0 ? 'flex' : 'none';
    }
}

function toggleHistory() {
    historyVisible = !historyVisible;
    var modal = document.getElementById('historyModal');
    
    if (historyVisible) {
        modal.classList.remove('hidden');
        renderHistoryList();
        document.body.classList.add('modal-open');
    } else {
        modal.classList.add('hidden');
        document.body.classList.remove('modal-open');
    }
}

function renderHistoryList() {
    var list = document.getElementById('historyList');
    var total = document.getElementById('historyTotal');
    var tr = t();
    
    try {
        var saved = localStorage.getItem('raqa_report_history');
        if (saved) {
            reportHistory = JSON.parse(saved);
        }
    } catch (e) {
        reportHistory = [];
    }
    
    if (reportHistory.length === 0) {
        list.innerHTML = 
            '<div class="text-gray-400 text-center py-20">' +
                '<i class="fas fa-inbox text-6xl mb-4 opacity-30 block"></i>' +
                '<span class="text-lg">' + tr.historyEmpty + '</span>' +
            '</div>';
        total.textContent = tr.historyTotal + ': 0 ' + (state.isUz ? 'ta hisobot' : 'отчетов');
        return;
    }
    
    total.textContent = tr.historyTotal + ': ' + reportHistory.length + ' ' + (state.isUz ? 'ta hisobot' : 'отчетов');
    
    var reversed = reportHistory.slice().reverse();
    
    var html = '';
    reversed.forEach(function(entry, index) {
        html += 
            '<div class="bg-gray-100 dark:bg-gray-700/50 rounded-lg p-3 border-l-4 ' + (entry.color === 'text-red-400' ? 'border-red-500' : 'border-green-500') + ' hover:bg-gray-200 dark:hover:bg-gray-700/80 transition">' +
                '<div class="flex justify-between items-start mb-2">' +
                    '<div class="flex items-center gap-2">' +
                        '<span class="text-[10px] text-gray-500 dark:text-gray-400">#' + (reportHistory.length - index) + '</span>' +
                        '<span class="' + entry.color + ' text-sm font-bold">' + entry.status + '</span>' +
                    '</div>' +
                    '<span class="text-[10px] text-gray-500 dark:text-gray-400">🕒 ' + entry.timestamp + '</span>' +
                '</div>' +
                '<div class="text-xs text-gray-700 dark:text-gray-300 space-y-1 max-h-48 overflow-y-auto">' + entry.html + '</div>' +
                (entry.route ? '<div class="mt-2 text-xs text-blue-600 dark:text-blue-300 border-t border-gray-300 dark:border-gray-600 pt-2">' + entry.route + '</div>' : '') +
                (entry.summary ? 
                    '<div class="mt-2 text-[10px] text-gray-500 dark:text-gray-400 border-t border-gray-300 dark:border-gray-600 pt-2">' +
                        (entry.summary.totalTrips ? '🚛 ' + tr.labelTotalTrips + ': ' + entry.summary.totalTrips + ' | ' : '') +
                        (entry.summary.totalTime ? '⏱ ' + tr.labelTotalTime + ': ' + entry.summary.totalTime : '') +
                        (entry.summary.totalFuel ? ' | ⛽ ' + entry.summary.totalFuel : '') +
                    '</div>' : '') +
            '</div>';
    });
    
    list.innerHTML = html;
    list.scrollTop = 0;
}

function clearHistory() {
    var tr = t();
    if (!confirm(tr.historyClearConfirm)) return;
    
    reportHistory = [];
    localStorage.removeItem('raqa_report_history');
    updateHistoryBadge();
    renderHistoryList();
    showToast(tr.historyCleared);
}

function calcVolumeCm(l, w, h) {
    return (l / 100) * (w / 100) * (h / 100);
}

function measureCargo(items) {
    return {
        boxes: items.reduce(function(s, a) { return s + a.boxCount; }, 0),
        weight: items.reduce(function(s, a) { return s + a.boxCount * a.weight; }, 0),
        volume: items.reduce(function(s, a) { return s + a.boxCount * a.volume; }, 0)
    };
}

function pct(part, whole) {
    if (!whole || whole <= 0) return 0;
    return (part / whole) * 100;
}

function buildAmmoList() {
    var result = [];
    state.selectedAmmo.forEach(function(item) {
        var a = state.ammoTypes.find(function(t) { return t.id === item.typeId; });
        if (!a) return;
        var boxCount = 0;
        if (item.count > 0) {
            boxCount = Math.ceil(item.count / (a.boxCapacity || 1));
        }
        result.push({
            name: a.name,
            count: item.count,
            boxCount: boxCount,
            weight: a.weight,
            volume: calcVolumeCm(a.length, a.width, a.height),
            boxCapacity: a.boxCapacity || 0
        });
    });
    return result.filter(function(a) { return a !== null && a.count > 0; });
}

function createEmptyVehicle(tr, unitNum) {
    return {
        typeId: tr.id,
        name: tr.name,
        unitNum: unitNum,
        maxW: tr.maxWeight,
        maxV: calcVolumeCm(tr.length, tr.width, tr.height),
        fuelPer100: tr.fuelPer100 || 0,
        curW: 0,
        curV: 0,
        boxLogs: [],
        weightLogs: []
    };
}

function cloneAmmoList(ammoList) {
    return ammoList.map(function(a) { return { name: a.name, count: a.count, boxCount: a.boxCount, weight: a.weight, volume: a.volume, boxCapacity: a.boxCapacity }; });
}

function fillOneVehicle(vehicle, remaining) {
    // Bitta mashina: quti og'irligi yuk ko'tarishdan, quti hajmi yukxona hajmidan oshmasligi kerak.
    // Ikkalasi ham sig'sa quti yuklanadi.
    var changed = true;
    while (changed) {
        changed = false;
        for (var i = 0; i < remaining.length; i++) {
            var ammo = remaining[i];
            if (ammo.boxCount <= 0) continue;
            var boxWeight = ammo.weight;
            var boxVolume = ammo.volume;
            if (!(boxWeight > 0) || !(boxVolume > 0)) continue;

            var roomW = vehicle.maxW - vehicle.curW;
            var roomV = vehicle.maxV - vehicle.curV;
            if (roomW + 1e-6 < boxWeight || roomV + 1e-6 < boxVolume) continue;

            var fitW = Math.floor((roomW + 1e-9) / boxWeight);
            var fitV = Math.floor((roomV + 1e-9) / boxVolume);
            var fit = Math.min(fitW, fitV, ammo.boxCount);

            if (fit > 0) {
                vehicle.curW += fit * boxWeight;
                vehicle.curV += fit * boxVolume;
                vehicle.boxLogs.push(fit + ' ' + (state.isUz ? 'quti' : 'ящ') + ' ' + ammo.name);
                vehicle.weightLogs.push((fit * boxWeight).toFixed(0) + ' kg');
                ammo.boxCount -= fit;
                changed = true;
            }
        }
    }
}

function packVehicles(ammoList, tr, maxCount) {
    var remaining = cloneAmmoList(ammoList);
    var vehicles = [];
    var limit = Math.max(0, maxCount);
    for (var i = 0; i < limit; i++) {
        if (!remaining.some(function(a) { return a.boxCount > 0; })) break;
        var vehicle = createEmptyVehicle(tr, i + 1);
        fillOneVehicle(vehicle, remaining);
        if (vehicle.curW <= 0 && vehicle.curV <= 0) {
            return { vehicles: vehicles, remaining: remaining, blocked: true };
        }
        vehicles.push(vehicle);
    }
    return { vehicles: vehicles, remaining: remaining, blocked: false };
}

function vehiclesNeeded(ammoList, tr) {
    var sim = packVehicles(ammoList, tr, 500);
    if (sim.remaining.some(function(a) { return a.boxCount > 0; })) return null;
    if (sim.vehicles.length === 0) return null;
    return sim.vehicles;
}

function recommendTransport(ammoList) {
    var cargo = measureCargo(ammoList);
    var best = null;
    state.transportTypes.forEach(function(tr) {
        var vehicles = vehiclesNeeded(ammoList, tr);
        if (!vehicles) return;
        var count = vehicles.length;
        var capW = tr.maxWeight * count;
        var capV = calcVolumeCm(tr.length, tr.width, tr.height) * count;
        var weightPct = pct(cargo.weight, capW);
        var volumePct = pct(cargo.volume, capV);
        var fill = (weightPct + volumePct) / 2;
        if (!best || count < best.count || (count === best.count && fill > best.fill)) {
            best = {
                tr: tr,
                count: count,
                vehicles: vehicles,
                weightPct: weightPct,
                volumePct: volumePct,
                fill: fill
            };
        }
    });
    return best;
}

function buildSelectedFleet(ammoList) {
    var remaining = cloneAmmoList(ammoList);
    var fleet = [];
    state.selectedTrans.forEach(function(item) {
        var tr = state.transportTypes.find(function(tp) { return tp.id === item.typeId; });
        if (!tr) return;
        var n = Math.max(1, parseInt(item.count, 10) || 1);
        for (var i = 0; i < n; i++) {
            var vehicle = createEmptyVehicle(tr, i + 1);
            fillOneVehicle(vehicle, remaining);
            fleet.push(vehicle);
        }
    });
    return { fleet: fleet, remaining: remaining };
}

function transportFitPreview(tr, count) {
    var cargo = buildAmmoList();
    if (!cargo.length || !tr) return null;
    var n = Math.max(1, parseInt(count, 10) || 1);
    var capW = tr.maxWeight * n;
    var capV = calcVolumeCm(tr.length, tr.width, tr.height) * n;
    var totals = measureCargo(cargo);
    var wPct = pct(totals.weight, capW);
    var vPct = pct(totals.volume, capV);
    var sim = packVehicles(cargo, tr, n);
    var left = measureCargo(sim.remaining).boxes;
    var fits = left === 0 && !sim.blocked;
    var loaded = totals.boxes - left;
    var text = '⚖️ ' + Math.round(wPct) + '% · 📐 ' + Math.round(vPct) + '%';
    if (!fits) {
        text += ' · ' + (state.isUz ? "sig'maydi" : 'не влезает') + ' · ' + loaded + '/' + totals.boxes + ' ' + (state.isUz ? 'quti' : 'ящ');
    }
    return { fits: fits, text: text };
}

function fillBars(weightPct, volumePct) {
    var tr = t();
    var w = Math.max(0, Math.min(weightPct, 100));
    var v = Math.max(0, Math.min(volumePct, 100));
    return '<div class="mt-1">' +
        '<div class="flex justify-between text-[10px]"><span>⚖️ ' + tr.labelBedWeight + '</span><span>' + Math.round(weightPct) + '%</span></div>' +
        '<div class="progress-bar-wrap"><div class="bar bg-green-500" style="width:' + w + '%"></div></div>' +
        '<div class="flex justify-between text-[10px] mt-0.5"><span>📐 ' + tr.labelBedVolume + '</span><span>' + Math.round(volumePct) + '%</span></div>' +
        '<div class="progress-bar-wrap"><div class="bar bg-blue-500" style="width:' + v + '%"></div></div>' +
    '</div>';
}

function waveSignature(fleet) {
    return JSON.stringify(fleet.map(function(v) {
        return {
            name: v.name,
            typeId: v.typeId,
            loaded: v.curW > 0,
            curW: Math.round(v.curW * 10) / 10,
            curV: Math.round(v.curV * 1000) / 1000,
            boxLogs: v.boxLogs.slice().sort()
        };
    }));
}

function groupIdenticalWaves(waves) {
    var groups = [];
    waves.forEach(function(fleet) {
        var sig = waveSignature(fleet);
        var last = groups[groups.length - 1];
        if (last && last.sig === sig) {
            last.to += 1;
        } else {
            groups.push({ sig: sig, from: groups.length ? groups[groups.length - 1].to + 1 : 1, to: groups.length ? groups[groups.length - 1].to + 1 : 1, fleet: fleet });
        }
    });
    return groups;
}

function waveRangeLabel(from, to) {
    if (state.isUz) {
        return from === to ? (from + '-qatnov') : (from + '–' + to + '-qatnovlar');
    }
    return from === to ? ('Рейс ' + from) : ('Рейсы ' + from + '–' + to);
}

function groupVehicles(vehicles) {
    var groups = [];
    vehicles.forEach(function(v) {
        var key = JSON.stringify({
            name: v.name,
            maxW: v.maxW,
            maxV: v.maxV,
            curW: v.curW,
            curV: v.curV,
            boxLogs: v.boxLogs.slice().sort(),
            weightLogs: v.weightLogs.slice().sort()
        });
        var existing = groups.find(function(g) { return g.key === key; });
        if (existing) {
            existing.count++;
            existing.unitNums.push(v.unitNum);
        } else {
            groups.push({
                key: key,
                count: 1,
                unitNums: [v.unitNum],
                vehicle: v
            });
        }
    });
    return groups;
}

function formatTime(totalHours) {
    var days = Math.floor(totalHours / 24);
    var hours = Math.floor(totalHours % 24);
    var minutes = Math.round((totalHours - Math.floor(totalHours)) * 60);
    
    var tr = t();
    var parts = [];
    if (days > 0) parts.push(days + ' ' + tr.labelDays);
    if (hours > 0) parts.push(hours + ' ' + tr.labelHours);
    if (minutes > 0 && days === 0) parts.push(minutes + ' ' + tr.labelMinutes);
    if (parts.length === 0) return '0 ' + tr.labelHours;
    return parts.join(' ');
}

function formatTimeShort(totalHours) {
    var hours = Math.floor(totalHours);
    var minutes = Math.round((totalHours - hours) * 60);
    var tr = t();
    if (hours > 0 && minutes > 0) return hours + ' ' + tr.labelHours + ' ' + minutes + ' ' + tr.labelMinutes;
    if (hours > 0) return hours + ' ' + tr.labelHours;
    return minutes + ' ' + tr.labelMinutes;
}

function formatLiters(n) {
    if (!n || n <= 0) return '0 l';
    if (n >= 100) return Math.round(n) + ' l';
    return (Math.round(n * 10) / 10) + ' l';
}

function fuelLiters(rate, km) {
    if (!rate || !km || rate <= 0 || km <= 0) return 0;
    return (km / 100) * rate;
}

function selectedFleetCapacity() {
    var capW = 0;
    var capV = 0;
    var count = 0;
    state.selectedTrans.forEach(function(item) {
        var tr = state.transportTypes.find(function(tp) { return tp.id === item.typeId; });
        if (!tr) return;
        var n = Math.max(1, parseInt(item.count, 10) || 1);
        capW += tr.maxWeight * n;
        capV += calcVolumeCm(tr.length, tr.width, tr.height) * n;
        count += n;
    });
    return { capW: capW, capV: capV, count: count };
}

function planShuttle(ammoList) {
    var remaining = cloneAmmoList(ammoList);
    var waves = [];
    var guard = 0;
    while (remaining.some(function(a) { return a.boxCount > 0; })) {
        if (guard++ > 500) {
            return { waves: waves, remaining: remaining, blocked: true };
        }
        var before = remaining.reduce(function(s, a) { return s + a.boxCount; }, 0);
        var packed = buildSelectedFleet(remaining);
        var after = packed.remaining.reduce(function(s, a) { return s + a.boxCount; }, 0);
        if (after >= before) {
            return { waves: waves, remaining: packed.remaining, blocked: true };
        }
        waves.push(packed.fleet);
        remaining = packed.remaining;
    }
    return { waves: waves, remaining: remaining, blocked: false };
}

function collectVehicleTrips(waves, dist) {
    var order = [];
    var map = {};
    waves.forEach(function(fleet, wi) {
        fleet.forEach(function(v) {
            var key = v.typeId + ':' + v.unitNum + ':' + v.name;
            if (!map[key]) {
                map[key] = {
                    name: v.name,
                    unitNum: v.unitNum,
                    trips: 0,
                    km: 0,
                    fuel: 0,
                    fuelPer100: v.fuelPer100 || 0,
                    reserveWaves: []
                };
                order.push(map[key]);
            }
            if (v.curW > 0) {
                var tripKm = dist > 0 ? dist * 2 : 0;
                map[key].trips += 1;
                map[key].km += tripKm;
                map[key].fuel += fuelLiters(v.fuelPer100, tripKm);
            } else {
                map[key].reserveWaves.push(wi + 1);
            }
        });
    });
    return order;
}

function publishReport(reportHTML, status, color, summary) {
    var reportContent = document.getElementById('reportContent');
    var now = new Date();
    var timeString = now.toLocaleString(state.isUz ? 'uz-UZ' : 'ru-RU');
    saveReportToHistory(reportHTML, status, color, timeString, '', summary);
    reportContent.innerHTML =
        '<div class="text-[10px] text-gray-400 mb-1">🕒 ' + timeString + '</div>' +
        '<div class="' + color + ' text-base font-bold mb-2">' + status + '</div>' +
        '<div class="text-xs text-gray-200 space-y-1">' + reportHTML + '</div>';
    reportContent.scrollTop = 0;
}

function renderRouteCalculation(ammoList, dist, speed) {
    var welcomeMsg = document.getElementById('welcomeMessage');
    if (welcomeMsg) welcomeMsg.remove();

    var boxWord = state.isUz ? 'quti' : 'ящ';
    var pieceWord = state.isUz ? 'dona' : 'шт';
    var uz = state.isUz;
    var totals = measureCargo(ammoList);
    var cap = selectedFleetCapacity();
    var shuttle = planShuttle(ammoList);
    var waves = shuttle.waves;
    var waveCount = waves.length;
    var oneWay = speed > 0 ? dist / speed : 0;
    var roundTrip = oneWay * 2;
    var totalHours = roundTrip * waveCount;
    var totalTimeStr = speed > 0 && waveCount > 0 ? formatTime(totalHours) : '';
    var vehicleTrips = collectVehicleTrips(waves, dist);
    var totalFuel = vehicleTrips.reduce(function(s, v) { return s + v.fuel; }, 0);
    var totalKm = vehicleTrips.reduce(function(s, v) { return s + v.km; }, 0);
    var fuelStr = formatLiters(totalFuel);
    var missingRate = vehicleTrips.some(function(v) { return v.trips > 0 && !(v.fuelPer100 > 0); });

    var boxesDetail = '';
    ammoList.forEach(function(a) {
        var lineW = a.boxCount * a.weight;
        var lineV = a.boxCount * a.volume;
        boxesDetail += '<div class="mb-1">' +
            a.boxCount + ' ' + boxWord + ' ' + a.name + ' (' + a.count + ' ' + pieceWord + ')' +
            '<div class="text-gray-400">' +
                a.boxCount + ' × ' + a.weight + ' kg = ' + lineW.toFixed(0) + ' kg · ' +
                a.boxCount + ' × ' + a.volume.toFixed(3) + ' m³ = ' + lineV.toFixed(2) + ' m³' +
            '</div></div>';
    });

    var status = '✅ ' + (uz ? 'Muvaffaqiyatli!' : 'Успешно!');
    var color = 'text-green-400';
    if (shuttle.blocked) {
        status = '⚠️ ' + (uz ? 'DIQQAT! Qolgan yuk tanlangan mashinaga sig\'maydi!' : 'ВНИМАНИЕ! Остаток не помещается в выбранный транспорт!');
        color = 'text-red-400';
    } else if (waveCount > 1) {
        status = '✅ ' + (uz ? waveCount + ' qatnovda yetkaziladi' : 'Доставка за ' + waveCount + ' рейса');
    }

    var html =
        '<div class="text-xs text-blue-300 font-bold mb-2">📦 ' + (uz ? 'Yuk hisobi' : 'Расчет груза') + '</div>' +
        '<div class="box-info mb-2">' +
            '<div class="font-bold text-green-300">' + (uz ? '📦 Yuk haqida ma\'lumot' : '📦 Информация о грузе') + '</div>' +
            '<div class="text-green-200 text-[10px]">' + boxesDetail + '</div>' +
            '<div class="text-gray-300 text-[10px] mt-0.5">⚖️ ' + t().labelWeight + ': ' + totals.weight.toFixed(0) + ' kg | 📐 ' + t().labelVolume + ': ' + totals.volume.toFixed(2) + ' m³</div>' +
            '<div class="text-gray-400 text-[10px]">' + (uz ? '1 qatnov sig\'imi (tanlangan park)' : 'Вместимость 1 рейса (выбранный парк)') + ': ' + cap.capW.toFixed(0) + ' kg · ' + cap.capV.toFixed(2) + ' m³ · ' + cap.count + ' ' + pieceWord + '</div>' +
        '</div>';

    if (!shuttle.blocked && waveCount > 0) {
        html +=
            '<div class="bg-green-900/40 p-2 rounded-lg border-l-4 border-green-500 mb-2">' +
                '<div class="font-bold text-green-300 text-xs">✅ ' + (uz
                    ? 'Faqat tanlangan mashinalar ishlatiladi. Yuk ' + waveCount + ' qatnovda chiqadi.'
                    : 'Используются только выбранные машины. Груз уходит за ' + waveCount + ' рейс(ов).') + '</div>' +
                '<div class="text-gray-300 text-[10px]">' + (uz
                    ? 'Bir qatnov ichida mashinalar birga yuradi. Keyingi qatnov oldingisi qaytib kelgach boshlanadi.'
                    : 'В одном рейсе машины идут вместе. Следующий рейс начинается после возврата.') + '</div>' +
            '</div>';
    }

    if (shuttle.blocked) {
        var left = measureCargo(shuttle.remaining);
        html +=
            '<div class="bg-red-900/40 p-2 rounded-lg border-l-4 border-red-500 mb-2">' +
                '<div class="font-bold text-red-300 text-xs">' + (uz ? '❌ Qolgan quti birorta tanlangan yukxonaga sig\'maydi.' : '❌ Оставшийся ящик не входит ни в одну выбранную машину.') + '</div>' +
                '<div class="text-gray-300 text-[10px]">' + t().labelRemaining + ': <b class="text-white">' + left.boxes + ' ' + boxWord + '</b> (' + left.weight.toFixed(0) + ' kg · ' + left.volume.toFixed(2) + ' m³)</div>' +
                '<div class="text-gray-400 text-[10px]">' + (uz ? 'Bajarilgan qatnovlar hisobga olindi, qolgani to\'xtatildi.' : 'Выполненные рейсы учтены, остаток остановлен.') + '</div>' +
            '</div>';
    }

    html +=
        '<div class="report-summary">' +
            '<div class="stat-item"><span class="label">🔄 ' + t().labelTotalTrips + '</span><span class="value">' + waveCount + '</span></div>' +
            '<div class="stat-item"><span class="label">🚛 ' + (uz ? 'Park' : 'Парк') + '</span><span class="value">' + cap.count + ' ' + pieceWord + '</span></div>' +
            '<div class="stat-item"><span class="label">📦 ' + t().labelBoxes + '</span><span class="value">' + totals.boxes + ' ' + boxWord + '</span></div>' +
            (totalTimeStr ? '<div class="stat-item"><span class="label">⏱ ' + t().labelTotalTime + '</span><span class="value text-green-300">' + totalTimeStr + '</span></div>' : '') +
            '<div class="stat-item"><span class="label">⛽ ' + t().labelFuelTotal + '</span><span class="value text-yellow-300">' + fuelStr + '</span></div>' +
        '</div>';

    html += '<div class="trip-info">';
    html += '<div class="trip-row"><span class="label">📏 ' + t().labelDist + '</span><span class="value">' + dist + ' km</span></div>';
    if (speed > 0) {
        html += '<div class="trip-row"><span class="label">⚡ ' + t().labelSpeed + '</span><span class="value">' + speed + ' km/h</span></div>';
        html += '<div class="trip-row"><span class="label">➡ ' + t().labelGoTime + '</span><span class="value">' + dist + ' ÷ ' + speed + ' = ' + formatTimeShort(oneWay) + '</span></div>';
        html += '<div class="trip-row"><span class="label">🔄 ' + t().labelPerTrip + '</span><span class="value">' + formatTimeShort(roundTrip) + ' (' + t().labelRoundTrip + ')</span></div>';
        if (waveCount > 0) {
            html += '<div class="trip-row"><span class="label">⏱ ' + t().labelTotalTimeDetail + '</span><span class="value text-green-300 font-bold">' + waveCount + ' × ' + formatTimeShort(roundTrip) + ' = ' + totalTimeStr + '</span></div>';
        }
    } else {
        html += '<div class="trip-row"><span class="label">⏱ ' + t().labelTotalTime + '</span><span class="value">' + (uz ? 'Tezlikni kiriting' : 'Укажите скорость') + '</span></div>';
    }
    html += '<div class="trip-row"><span class="label">🛣 ' + (uz ? 'Mashina-kilometr' : 'Машино-километры') + '</span><span class="value">' + totalKm.toFixed(0) + ' km</span></div>';
    html += '<div class="trip-row"><span class="label">⛽ ' + t().labelFuelTotal + '</span><span class="value text-yellow-300 font-bold">' + fuelStr + '</span></div>';
    if (missingRate) {
        html += '<div class="text-yellow-200 text-[10px] mt-1">' + (uz ? 'Sarf kiritilmagan mashina yoqilg\'isi 0 deb olindi.' : 'У машины без расхода топливо принято за 0.') + '</div>';
    }
    html += '</div>';

    if (vehicleTrips.length > 0) {
        html += '<div class="font-bold text-yellow-200 text-xs mt-2 mb-1">🚛 ' + t().labelVehicleTrips + ':</div>';
        vehicleTrips.forEach(function(v) {
            var lastWave = waveCount;
            var reserveLast = v.reserveWaves.indexOf(lastWave) !== -1;
            var note = '';
            if (v.trips === 0) {
                note = uz ? 'Zahira — qatnovga chiqmadi' : 'Резерв — в рейс не выходил';
            } else if (reserveLast) {
                note = uz ? 'Oxirgi qatnovda zahira' : 'В последнем рейсе резерв';
            } else if (v.reserveWaves.length) {
                note = (uz ? 'Zahira qatnov: ' : 'Резерв в рейсе: ') + v.reserveWaves.join(', ');
            }
            html +=
                '<div class="report-vehicle bg-gray-700/40 rounded-lg border-l-4 ' + (v.trips === 0 || reserveLast ? 'border-yellow-500' : 'border-blue-400') + '">' +
                    '<div class="font-bold text-white">' + v.name + ' #' + v.unitNum + '</div>' +
                    '<div class="text-gray-300 text-[10px]">' + v.trips + ' ' + (uz ? 'marta borib keldi' : 'рейсов туда-обратно') +
                        (note ? ' · ' + note : '') + '</div>' +
                    '<div class="text-gray-400 text-[10px]">' + v.km.toFixed(0) + ' km · ' + (v.fuelPer100 || 0) + ' l/100 km · ⛽ ' + formatLiters(v.fuel) + '</div>' +
                '</div>';
        });
    }

    groupIdenticalWaves(waves).forEach(function(group) {
        var fleet = group.fleet;
        var span = group.to - group.from + 1;
        var loaded = fleet.filter(function(v) { return v.curW > 0; });
        var reserve = fleet.filter(function(v) { return v.curW === 0; });
        var waveFuel = loaded.reduce(function(s, v) { return s + fuelLiters(v.fuelPer100, dist * 2); }, 0);
        var cargoHint = loaded.map(function(v) { return v.boxLogs.join(', '); }).filter(Boolean).join(' · ');
        var sameNote = span > 1
            ? (uz ? span + ' ta bir xil qatnov' : span + ' одинаковых рейса')
            : (uz ? 'alohida qatnov' : 'отдельный рейс');
        var openAttr = waveCount === 1 ? ' open' : '';
        html += '<details class="wave-group"' + openAttr + '>' +
            '<summary>' +
                '<span class="wave-title">📋 ' + waveRangeLabel(group.from, group.to) + '</span>' +
                '<span class="wave-meta">' + sameNote +
                    (cargoHint ? ' · ' + cargoHint : '') +
                    ' · ⛽ ' + formatLiters(span > 1 ? waveFuel * span : waveFuel) +
                    (span > 1 ? ' (' + formatLiters(waveFuel) + ' × ' + span + ')' : '') +
                '</span>' +
            '</summary>' +
            '<div class="wave-body">';
        if (span > 1) {
            html += '<div class="text-[10px] text-gray-400 mb-1">' + (uz
                ? 'Har bir qatnovdagi yuk bir xil. Tafsilot bitta qatnov uchun.'
                : 'Груз в каждом рейсе одинаковый. Детали показаны для одного рейса.') + '</div>';
        }
        groupVehicles(loaded).forEach(function(g, idx) {
            var v = g.vehicle;
            var pW = pct(v.curW, v.maxW);
            var pV = pct(v.curV, v.maxV);
            var label = g.count > 1 ? v.name + ' ×' + g.count : v.name + ' #' + g.unitNums[0];
            html +=
                '<div class="report-vehicle bg-gray-700/50 rounded-lg border-l-4 ' + (pW > 90 || pV > 90 ? 'border-green-500' : 'border-yellow-500') + '">' +
                    '<div class="font-bold text-white">' + (idx + 1) + '. ' + label + '</div>' +
                    '<div class="text-gray-300 text-[10px]">' + (v.boxLogs.join(', ') || '') + '</div>' +
                    '<div class="text-gray-400 text-[10px]">⚖️ ' + v.curW.toFixed(0) + ' / ' + v.maxW + ' kg (' + Math.round(pW) + '%)</div>' +
                    '<div class="text-gray-400 text-[10px]">📐 ' + v.curV.toFixed(2) + ' / ' + v.maxV.toFixed(2) + ' m³ (' + Math.round(pV) + '%)</div>' +
                    fillBars(pW, pV) +
                '</div>';
        });
        if (reserve.length) {
            groupVehicles(reserve).forEach(function(g) {
                var label = g.count > 1 ? g.vehicle.name + ' ×' + g.count : g.vehicle.name + ' #' + g.unitNums[0];
                html +=
                    '<div class="report-vehicle bg-gray-700/30 rounded-lg border-l-4 border-yellow-500">' +
                        '<div class="font-bold text-yellow-300">' + label + '</div>' +
                        '<div class="text-gray-400 text-[10px]">' + (uz ? 'Zahira — bu qatnovga chiqmaydi, yoqilg\'i sarflanmaydi' : 'Резерв — в этот рейс не выходит, топливо не тратит') + '</div>' +
                    '</div>';
            });
        }
        html += '<div class="text-[10px] text-gray-400 mb-1">⛽ ' + t().labelWaveFuel + ': ' + formatLiters(waveFuel) +
            (speed > 0 ? ' · ⏱ ' + formatTimeShort(roundTrip) : '') +
            (span > 1 ? ' · ' + (uz ? 'jami' : 'всего') + ' ' + formatLiters(waveFuel * span) : '') +
            '</div></div></details>';
    });

    publishReport(html, status, color, {
        totalTrips: waveCount,
        totalTime: totalTimeStr,
        totalFuel: fuelStr
    });
}

function calculateLogistics() {
    var reportContainer = document.getElementById('reportContainer');
    var welcomeMsg = document.getElementById('welcomeMessage');
    var reportContent = document.getElementById('reportContent');

    var dist = parseFloat(document.getElementById('distanceInput').value) || 0;
    var speed = parseFloat(document.getElementById('speedInput').value) || 0;

    if (state.selectedAmmo.length === 0 || state.selectedTrans.length === 0) {
        showToast(t().toastSelectBoth, 'error');
        return;
    }
    if (welcomeMsg) welcomeMsg.remove();

    var ammoList = buildAmmoList();
    if (ammoList.length === 0 || ammoList.every(function(a) { return a.count === 0; })) {
        showToast(state.isUz ? "O'q-dori miqdorini kiriting!" : "Введите количество боеприпасов!", 'error');
        return;
    }

    var selectedTypes = state.selectedTrans.map(function(item) {
        return state.transportTypes.find(function(tp) { return tp.id === item.typeId; });
    }).filter(function(tp) { return tp !== undefined; });

    if (selectedTypes.length === 0) {
        showToast(state.isUz ? "Transport tanlang!" : "Выберите транспорт!", 'error');
        return;
    }

    if (dist > 0) {
        renderRouteCalculation(ammoList, dist, speed);
        return;
    }

    var reportHTML = '';
    var status = '✅ ' + (state.isUz ? 'Muvaffaqiyatli!' : 'Успешно!');
    var color = 'text-green-400';
    var totalTimeStr = '';
    var boxWord = state.isUz ? 'quti' : 'ящ';
    var pieceWord = state.isUz ? 'dona' : 'шт';

    var totals = measureCargo(ammoList);
    var totalBoxes = totals.boxes;
    var totalWeight = totals.weight;
    var totalVolume = totals.volume;

    var boxesDetail = '';
    ammoList.forEach(function(a) {
        var lineW = a.boxCount * a.weight;
        var lineV = a.boxCount * a.volume;
        boxesDetail += '<div class="mb-1">' +
            a.boxCount + ' ' + boxWord + ' ' + a.name + ' (' + a.count + ' ' + pieceWord + ')' +
            '<div class="text-gray-400">' +
                a.boxCount + ' × ' + a.weight + ' kg = ' + lineW.toFixed(0) + ' kg · ' +
                a.boxCount + ' × ' + a.volume.toFixed(3) + ' m³ = ' + lineV.toFixed(2) + ' m³' +
            '</div></div>';
    });

    var packed = buildSelectedFleet(ammoList);
    var fleet = packed.fleet;
    var remaining = packed.remaining;

    var groups = groupVehicles(fleet);
    var emptyGroups = groupVehicles(fleet.filter(function(v) { return v.curW === 0; }));
    var loadedGroups = groups.filter(function(g) { return g.vehicle.curW > 0; });

    var capW = fleet.reduce(function(s, v) { return s + v.maxW; }, 0);
    var capV = fleet.reduce(function(s, v) { return s + v.maxV; }, 0);
    var weightPct = pct(totalWeight, capW);
    var volumePct = pct(totalVolume, capV);

    var remainingBoxes = remaining.reduce(function(s, a) { return s + a.boxCount; }, 0);
    var remainingWeight = remaining.reduce(function(s, a) { return s + a.boxCount * a.weight; }, 0);
    var remainingVolume = remaining.reduce(function(s, a) { return s + a.boxCount * a.volume; }, 0);
    var fitsAll = remainingBoxes === 0;

    var recommendation = fitsAll ? null : recommendTransport(ammoList);
    var planVehicles = fitsAll ? fleet.filter(function(v) { return v.curW > 0; }).length : (recommendation ? recommendation.count : 0);

    var roundTrip = 0;
    if (dist > 0 && speed > 0) {
        roundTrip = (dist / speed) * 2;
        totalTimeStr = formatTime(roundTrip);
    }

    reportHTML =
        '<div class="text-xs text-blue-300 font-bold mb-2">📦 ' + (state.isUz ? 'Yuk hisobi' : 'Расчет груза') + '</div>' +
        '<div class="box-info mb-2">' +
            '<div class="font-bold text-green-300">' + (state.isUz ? '📦 Yuk haqida ma\'lumot' : '📦 Информация о грузе') + '</div>' +
            '<div class="text-green-200 text-[10px]">' + boxesDetail + '</div>' +
            '<div class="text-gray-300 text-[10px] mt-0.5">⚖️ ' + t().labelWeight + ': ' + totalWeight.toFixed(0) + ' kg | 📐 ' + t().labelVolume + ': ' + totalVolume.toFixed(2) + ' m³</div>' +
            '<div class="text-gray-400 text-[10px]">' + (state.isUz ? 'Yukxona sig\'imi' : 'Вместимость кузова') + ': ' + capW.toFixed(0) + ' kg · ' + capV.toFixed(2) + ' m³</div>' +
        '</div>';

    if (!fitsAll) {
        status = "⚠️ " + (state.isUz ? 'DIQQAT! Sig\'im yetarli emas!' : 'ВНИМАНИЕ! Вместимость недостаточна!');
        color = 'text-red-400';

        reportHTML +=
            '<div class="bg-red-900/40 p-2 rounded-lg border-l-4 border-red-500 mb-2">' +
                '<div class="font-bold text-red-300 text-xs">' + (state.isUz ? '❌ Yuk to\'liq sig\'madi!' : '❌ Груз полностью не поместился!') + '</div>' +
                '<div class="text-gray-300 text-[10px]">' + t().labelRemaining + ': <b class="text-white">' + remainingBoxes + ' ' + boxWord + '</b> (' + remainingWeight.toFixed(0) + ' kg · ' + remainingVolume.toFixed(2) + ' m³)</div>' +
                '<div class="text-gray-400 text-[10px]">' + (state.isUz ? 'Solishtirish: jami qutilar og\'irligi va hajmi tanlangan yukxonaga nisbatan' : 'Сравнение: вес и объем всех ящиков к кузову') + '</div>' +
                fillBars(weightPct, volumePct) +
            '</div>';

        if (recommendation) {
            reportHTML +=
                '<div class="bg-blue-900/40 p-2 rounded-lg border-l-4 border-blue-400 mb-2">' +
                    '<div class="font-bold text-blue-200 text-xs">💡 ' + t().labelRecommend + '</div>' +
                    '<div class="text-white text-[11px] font-semibold">' + recommendation.count + ' ' + pieceWord + ' ' + recommendation.tr.name + '</div>' +
                    '<div class="text-gray-300 text-[10px]">' + (state.isUz ? 'Shu mashinalar birga chiqsa, og\'irlik ham, hajm ham sig\'adi.' : 'Эти машины вместе забирают груз и по весу, и по объему.') + '</div>' +
                    fillBars(recommendation.weightPct, recommendation.volumePct) +
                '</div>';
        } else {
            reportHTML +=
                '<div class="text-red-300 text-[10px] mb-2">' +
                    (state.isUz ? 'Bazadagi transportlarning hech biri bu qutilarni ko\'tara olmaydi. Yukxona hajmi yoki yuk ko\'tarishni oshiring.' : 'Ни один транспорт в базе не вмещает эти ящики. Увеличьте объем кузова или грузоподъемность.') +
                '</div>';
        }
    } else {
        reportHTML +=
            '<div class="bg-green-900/40 p-2 rounded-lg border-l-4 border-green-500 mb-2">' +
                '<div class="font-bold text-green-300 text-xs">✅ ' + (state.isUz ? 'Og\'irlik ham, hajm ham sig\'di!' : 'Поместилось и по весу, и по объему!') + '</div>' +
                fillBars(weightPct, volumePct) +
            '</div>';
    }

    var loadedCount = fleet.filter(function(v) { return v.curW > 0; }).length;
    var emptyCount = fleet.filter(function(v) { return v.curW === 0; }).length;

    reportHTML +=
        '<div class="report-summary">' +
            '<div class="stat-item"><span class="label">🚛 ' + t().labelVehiclesUsed + '</span><span class="value">' + (fitsAll ? loadedCount : planVehicles) + ' ' + pieceWord + '</span></div>' +
            '<div class="stat-item"><span class="label">📦 ' + t().labelLoaded + '</span><span class="value">' + (totalBoxes - remainingBoxes) + ' / ' + totalBoxes + ' ' + boxWord + '</span></div>' +
            (emptyCount > 0 && fitsAll ? '<div class="stat-item"><span class="label">🔄 ' + t().labelReserve + '</span><span class="value">' + emptyCount + ' ' + pieceWord + '</span></div>' : '') +
            (totalTimeStr ? '<div class="stat-item"><span class="label">⏱ ' + t().labelOneTrip + '</span><span class="value text-green-300">' + totalTimeStr + '</span></div>' : '') +
        '</div>';

    if (dist > 0 && speed > 0) {
        reportHTML +=
            '<div class="trip-info">' +
                '<div class="trip-row"><span class="label">📏 ' + t().labelDist + '</span><span class="value">' + dist + ' km</span></div>' +
                '<div class="trip-row"><span class="label">⚡ ' + t().labelSpeed + '</span><span class="value">' + speed + ' km/h</span></div>' +
                '<div class="trip-row"><span class="label">🔄 ' + t().labelPerTrip + '</span><span class="value">' + formatTimeShort(roundTrip) + '</span></div>' +
                '<div class="trip-row"><span class="label">🚛 ' + t().labelVehiclesUsed + '</span><span class="value">' + (fitsAll ? loadedCount : planVehicles) + '</span></div>' +
                '<div class="trip-row"><span class="label">⏱ ' + t().labelTotalTimeDetail + '</span><span class="value text-green-300 font-bold">' + totalTimeStr + '</span></div>' +
            '</div>';
    }

    if (loadedGroups.length > 0) {
        reportHTML += '<div class="font-bold text-green-300 text-xs mt-2 mb-1">📋 ' + (state.isUz ? 'Tanlangan transport' : 'Выбранный транспорт') + ':</div>';
        loadedGroups.forEach(function(g, idx) {
            var v = g.vehicle;
            var pW = pct(v.curW, v.maxW);
            var pV = pct(v.curV, v.maxV);
            var label = g.count > 1 ? v.name + ' ×' + g.count : v.name + ' #' + g.unitNums[0];

            reportHTML +=
                '<div class="report-vehicle bg-gray-700/50 rounded-lg border-l-4 ' + (pW > 90 || pV > 90 ? 'border-green-500' : (pW > 50 || pV > 50) ? 'border-yellow-500' : 'border-gray-500') + '">' +
                    '<div class="font-bold text-white">' + (idx + 1) + '. ' + label + '</div>' +
                    '<div class="text-gray-300 text-[10px]">' + (v.boxLogs.join(', ') || (state.isUz ? 'Bo\'sh' : 'Пустой')) + '</div>' +
                    '<div class="text-gray-400 text-[10px]">⚖️ ' + v.curW.toFixed(0) + ' / ' + v.maxW + ' kg (' + Math.round(pW) + '%)</div>' +
                    '<div class="text-gray-400 text-[10px]">📐 ' + v.curV.toFixed(2) + ' / ' + v.maxV.toFixed(2) + ' m³ (' + Math.round(pV) + '%)</div>' +
                    fillBars(pW, pV) +
                '</div>';
        });
    }

    if (emptyCount > 0) {
        reportHTML += '<div class="font-bold text-yellow-300 text-xs mt-2 mb-1">🔄 ' + t().labelReserve + ':</div>';
        emptyGroups.forEach(function(g) {
            var label = g.count > 1 ? g.vehicle.name + ' ×' + g.count : g.vehicle.name + ' #' + g.unitNums[0];
            reportHTML += 
                '<div class="report-vehicle bg-gray-700/30 rounded-lg border-l-4 border-yellow-500">' +
                    '<div class="font-bold text-yellow-300">' + label + '</div>' +
                    '<div class="text-gray-400 text-[10px]">' + (state.isUz ? 'Bo\'sh (zahira)' : 'Пустой (резерв)') + '</div>' +
                '</div>';
        });
    }

    var now = new Date();
    var timeString = now.toLocaleString(state.isUz ? 'uz-UZ' : 'ru-RU');
    var summary = { totalTrips: fitsAll ? loadedCount : planVehicles, totalTime: totalTimeStr };

    saveReportToHistory(reportHTML, status, color, timeString, '', summary);

    var fullReport = 
        '<div class="text-[10px] text-gray-400 mb-1">🕒 ' + timeString + '</div>' +
        '<div class="' + color + ' text-base font-bold mb-2">' + status + '</div>' +
        '<div class="text-xs text-gray-200 space-y-1">' + reportHTML + '</div>';
    
    reportContent.innerHTML = fullReport;
    reportContent.scrollTop = 0;
}

function openNewItemModal(type) {
    modalType = type;
    document.getElementById('newItemModal').classList.remove('hidden');
    document.body.classList.add('modal-open');
    var tr = t();
    var fields = document.getElementById('formFields');

    if (type === 'ammo') {
        document.getElementById('modalTitle').textContent = tr.modalAddAmmo;
        document.getElementById('modalSubtext').textContent = tr.modalSubtext;
        fields.innerHTML = 
            '<div>' +
                '<label class="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 block">' + (state.isUz ? 'Nomi' : 'Название') + '</label>' +
                '<input type="text" id="inpName" placeholder="' + tr.placeName + '" required class="form-input w-full p-2.5 border rounded-lg dark:bg-gray-700 dark:border-gray-600 text-sm outline-none focus:ring-2 focus:ring-green-500 text-gray-900 dark:text-white">' +
            '</div>' +
            '<div class="grid grid-cols-2 gap-2">' +
                '<div><label class="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 block">' + tr.placeLength + '</label><input type="number" id="inpLength" min="1" step="0.1" required class="form-input w-full p-2.5 border rounded-lg dark:bg-gray-700 dark:border-gray-600 text-sm outline-none focus:ring-2 focus:ring-green-500 text-gray-900 dark:text-white"></div>' +
                '<div><label class="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 block">' + tr.placeWidth + '</label><input type="number" id="inpWidth" min="1" step="0.1" required class="form-input w-full p-2.5 border rounded-lg dark:bg-gray-700 dark:border-gray-600 text-sm outline-none focus:ring-2 focus:ring-green-500 text-gray-900 dark:text-white"></div>' +
                '<div><label class="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 block">' + tr.placeHeight + '</label><input type="number" id="inpHeight" min="1" step="0.1" required class="form-input w-full p-2.5 border rounded-lg dark:bg-gray-700 dark:border-gray-600 text-sm outline-none focus:ring-2 focus:ring-green-500 text-gray-900 dark:text-white"></div>' +
                '<div><label class="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 block">' + tr.placeWeight + '</label><input type="number" id="inpWeight" min="0.1" step="0.1" required class="form-input w-full p-2.5 border rounded-lg dark:bg-gray-700 dark:border-gray-600 text-sm outline-none focus:ring-2 focus:ring-green-500 text-gray-900 dark:text-white"></div>' +
            '</div>' +
            '<div>' +
                '<label class="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 block">' + tr.modalBoxCapacity + '</label>' +
                '<input type="number" id="inpBoxCapacity" min="1" step="1" required class="form-input w-full p-2.5 border rounded-lg dark:bg-gray-700 dark:border-gray-600 text-sm outline-none focus:ring-2 focus:ring-green-500 text-gray-900 dark:text-white" placeholder="Masalan: 1080">' +
            '</div>';
    } else {
        document.getElementById('modalTitle').textContent = tr.modalAddTrans;
        document.getElementById('modalSubtext').textContent = tr.modalSubtext;
        fields.innerHTML = 
            '<div>' +
                '<label class="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 block">' + (state.isUz ? 'Nomi' : 'Название') + '</label>' +
                '<input type="text" id="inpName" placeholder="' + tr.placeName + '" required class="form-input w-full p-2.5 border rounded-lg dark:bg-gray-700 dark:border-gray-600 text-sm outline-none focus:ring-2 focus:ring-green-500 text-gray-900 dark:text-white">' +
            '</div>' +
            '<div class="grid grid-cols-2 gap-2">' +
                '<div><label class="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 block">' + tr.placeLength + '</label><input type="number" id="inpLength" min="1" step="0.1" required class="form-input w-full p-2.5 border rounded-lg dark:bg-gray-700 dark:border-gray-600 text-sm outline-none focus:ring-2 focus:ring-green-500 text-gray-900 dark:text-white"></div>' +
                '<div><label class="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 block">' + tr.placeWidth + '</label><input type="number" id="inpWidth" min="1" step="0.1" required class="form-input w-full p-2.5 border rounded-lg dark:bg-gray-700 dark:border-gray-600 text-sm outline-none focus:ring-2 focus:ring-green-500 text-gray-900 dark:text-white"></div>' +
                '<div><label class="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 block">' + tr.placeHeight + '</label><input type="number" id="inpHeight" min="1" step="0.1" required class="form-input w-full p-2.5 border rounded-lg dark:bg-gray-700 dark:border-gray-600 text-sm outline-none focus:ring-2 focus:ring-green-500 text-gray-900 dark:text-white"></div>' +
                '<div><label class="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 block">' + tr.placeMaxWeight + '</label><input type="number" id="inpWeight" min="1" step="1" required class="form-input w-full p-2.5 border rounded-lg dark:bg-gray-700 dark:border-gray-600 text-sm outline-none focus:ring-2 focus:ring-green-500 text-gray-900 dark:text-white"></div>' +
            '</div>' +
            '<div>' +
                '<label class="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 block">' + tr.placeFuel + '</label>' +
                '<input type="number" id="inpFuel" min="0.1" step="0.1" required class="form-input w-full p-2.5 border rounded-lg dark:bg-gray-700 dark:border-gray-600 text-sm outline-none focus:ring-2 focus:ring-green-500 text-gray-900 dark:text-white" placeholder="31">' +
            '</div>';
    }
}

function closeModal() {
    document.getElementById('newItemModal').classList.add('hidden');
    document.body.classList.remove('modal-open');
}

function saveNewItem(e) {
    e.preventDefault();
    var name = document.getElementById('inpName').value.trim();
    var l = parseFloat(document.getElementById('inpLength').value);
    var w = parseFloat(document.getElementById('inpWidth').value);
    var h = parseFloat(document.getElementById('inpHeight').value);
    var wt = parseFloat(document.getElementById('inpWeight').value);

    if (!name || !l || !w || !h || !wt) {
        showToast(t().toastInvalid, 'error');
        return;
    }

    if (modalType === 'ammo') {
        var boxCapacity = parseInt(document.getElementById('inpBoxCapacity').value) || 0;
        Database.addAmmo({ name: name, length: l, width: w, height: h, weight: wt, boxCapacity: boxCapacity });
        showToast(t().toastAmmoAdded);
    } else {
        var fuel = parseFloat(document.getElementById('inpFuel').value);
        if (!(fuel > 0)) {
            showToast(t().toastInvalid, 'error');
            return;
        }
        Database.addTransport({ name: name, length: l, width: w, height: h, maxWeight: wt, fuelPer100: fuel });
        showToast(t().toastTransAdded);
    }

    loadFromDatabase();
    closeModal();
    renderUI();
}

function toggleTheme() {
    state.isDark = !state.isDark;
    document.documentElement.classList.toggle('dark', state.isDark);
    document.getElementById('themeIcon').className = state.isDark ? 'fas fa-sun text-sm sm:text-base' : 'fas fa-moon text-sm sm:text-base';
    localStorage.setItem('raqa_theme', state.isDark ? 'dark' : 'light');
    // UI theme o'zgarishini qo'llash
    renderUI();
    if (historyVisible) renderHistoryList();
    if (dbModalVisible) renderDbModalContent();
}

function toggleLanguage() {
    state.isUz = !state.isUz;
    document.getElementById('langBtn').textContent = state.isUz ? 'UZ' : 'RU';
    localStorage.setItem('raqa_lang', state.isUz ? 'uz' : 'ru');
    translateUI();
    renderDatabasePanel();
    updateHistoryBadge();
    if (dbModalVisible) renderDbModalContent();
    if (historyVisible) renderHistoryList();
}

function translateUI() {
    var tr = t();
    
    var appTitle = document.getElementById('appTitle');
    if (appTitle) appTitle.textContent = tr.appTitle;
    
    var elements = document.querySelectorAll('[id]');
    elements.forEach(function(el) {
        var key = el.id;
        if (tr[key] && el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA') {
            el.textContent = tr[key];
        }
    });
    
    var modalSaveBtn = document.getElementById('modalSaveBtn');
    if (modalSaveBtn) modalSaveBtn.textContent = tr.saveBtn;
    
    var modalTitle = document.getElementById('modalTitle');
    if (modalTitle) modalTitle.textContent = tr.modalTitle;
    
    var modalSubtext = document.getElementById('modalSubtext');
    if (modalSubtext) modalSubtext.textContent = tr.modalSubtext;
    
    var historyTitle = document.getElementById('historyTitle');
    if (historyTitle) historyTitle.textContent = tr.historyTitle;
    
    var historyClear = document.getElementById('historyClear');
    if (historyClear) historyClear.textContent = tr.historyClear;
    
    var historyEmpty = document.getElementById('historyEmpty');
    if (historyEmpty) historyEmpty.textContent = tr.historyEmpty;
    
    if (dbModalVisible) {
        var stats = Database.getStats();
        document.getElementById('dbModalTabAmmo').innerHTML = tr.labelDbAmmo + ' (<span id="dbModalAmmoCount">' + stats.ammoTotal + '</span>)';
        document.getElementById('dbModalTabTrans').innerHTML = tr.labelDbTrans + ' (<span id="dbModalTransCount">' + stats.transportTotal + '</span>)';
        document.getElementById('labelDbTotal').textContent = tr.labelDbTotal;
    }
    
    if (historyVisible) {
        renderHistoryList();
    }
}

function toggleAmmoMenu() {
    var dropdown = document.getElementById('ammoDropdown');
    dropdown.classList.toggle('hidden');
    document.getElementById('transDropdown').classList.add('hidden');
    if (!dropdown.classList.contains('hidden')) {
        document.getElementById('ammoSearch').value = '';
        filterAmmoList();
        setTimeout(function() { document.getElementById('ammoSearch').focus(); }, 100);
    }
}

function toggleTransMenu() {
    var dropdown = document.getElementById('transDropdown');
    dropdown.classList.toggle('hidden');
    document.getElementById('ammoDropdown').classList.add('hidden');
    if (!dropdown.classList.contains('hidden')) {
        document.getElementById('transSearch').value = '';
        filterTransList();
        setTimeout(function() { document.getElementById('transSearch').focus(); }, 100);
    }
}

function toggleDbPanel() {
    toggleDbModal();
}

function renderDatabasePanel() {
    var stats = Database.getStats();
    document.getElementById('dbAmmoCount').textContent = stats.ammoTotal;
    document.getElementById('dbTransCount').textContent = stats.transportTotal;
    document.getElementById('dbCustomCount').textContent = stats.ammoCustom + stats.transportCustom;
}

document.addEventListener('DOMContentLoaded', function() {
    if (typeof Database !== 'undefined' && Database.init) {
        Database.init();
    } else {
        console.error('Database not loaded!');
        return;
    }
    
    loadFromDatabase();

    var savedTheme = localStorage.getItem('raqa_theme');
    if (savedTheme === 'dark') {
        state.isDark = true;
        document.documentElement.classList.add('dark');
        document.getElementById('themeIcon').className = 'fas fa-sun text-sm sm:text-base';
    }

    var savedLang = localStorage.getItem('raqa_lang');
    if (savedLang === 'ru') {
        state.isUz = false;
        document.getElementById('langBtn').textContent = 'RU';
    } else {
        state.isUz = true;
        document.getElementById('langBtn').textContent = 'UZ';
    }

    document.getElementById('newItemModal').addEventListener('click', function(e) {
        if (e.target.id === 'newItemModal') closeModal();
    });

    document.getElementById('dbModal').addEventListener('click', function(e) {
        if (e.target.id === 'dbModal') toggleDbModal();
    });

    document.addEventListener('click', function(e) {
        if (!e.target.closest('#addAmmoBtn') && !e.target.closest('#ammoDropdown')) {
            document.getElementById('ammoDropdown').classList.add('hidden');
        }
        if (!e.target.closest('#addTransBtn') && !e.target.closest('#transDropdown')) {
            document.getElementById('transDropdown').classList.add('hidden');
        }
    });

    renderUI();
});