// Навигация между страницами
const homePage = document.getElementById('homePage');
const calcPage = document.getElementById('calcPage');
const startBtn = document.getElementById('startBtn');
const backBtn = document.getElementById('backBtn');

// Функция для переключения страниц
function showPage(page) {
    homePage.classList.remove('active');
    calcPage.classList.remove('active');
    page.classList.add('active');
    
    // Прокрутка вверх при переходе на калькулятор
    if (page === calcPage) {
        document.querySelector('.info-section').style.display = 'none';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        document.querySelector('.info-section').style.display = 'block';
    }
}

// Обработчики событий для навигации
startBtn.addEventListener('click', () => showPage(calcPage));
backBtn.addEventListener('click', () => showPage(homePage));

// Плавный скролл к информационной секции
if (document.querySelector('.scroll-indicator')) {
    document.querySelector('.scroll-indicator').addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector('.info-section').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
}



// Объявляем глобальные переменные для хранения данных
let totalVolume = 0;
let totalReps = 0;
let totalSets = 0;
let setNumber = 0;

// Получаем элементы со страницы
const weightInput = document.getElementById('weight');
const repsInput = document.getElementById('reps');
const setsInput = document.getElementById('sets');
const addSetButton = document.getElementById('addSetBtn');
const resetButton = document.getElementById('resetBtn');

const totalVolumeElement = document.getElementById('totalVolume');
const totalRepsElement = document.getElementById('totalReps');
const totalSetsElement = document.getElementById('totalSets');
const averageWeightElement = document.getElementById('averageWeight');

const historyTable = document.getElementById('historyTable').getElementsByTagName('tbody')[0];

// Функция для расчёта среднего веса
function calculateAverageWeight() {
    if (totalReps === 0) return 0;
    return totalVolume / totalReps;
}

// Функция для обновления блока с статистикой
function updateStats() {
    totalVolumeElement.textContent = totalVolume.toLocaleString('ru-RU');
    totalRepsElement.textContent = totalReps.toLocaleString('ru-RU');
    totalSetsElement.textContent = totalSets.toLocaleString('ru-RU');
    
    const averageWeight = calculateAverageWeight();
    averageWeightElement.textContent = averageWeight.toFixed(1);
}

// Функция для добавления нового подхода (или нескольких)
function addSet() {
    const weight = parseFloat(weightInput.value);
    const reps = parseInt(repsInput.value);
    const sets = parseInt(setsInput.value);

    if (isNaN(weight) || isNaN(reps) || isNaN(sets) || weight <= 0 || reps <= 0 || sets <= 0) {
        alert('Пожалуйста, введите корректные значения!');
        return;
    }

    const setVolume = weight * reps;

    totalVolume += setVolume * sets;
    totalReps += reps * sets;
    totalSets += sets;

    updateStats();

    for (let i = 0; i < sets; i++) {
        setNumber++;
        addToHistoryTable(setNumber, weight, reps, setVolume);
    }

    weightInput.value = '';
    weightInput.focus();
}

// Функция для добавления строки в таблицу истории
function addToHistoryTable(number, weight, reps, volume) {
    const newRow = historyTable.insertRow();

    newRow.insertCell(0).textContent = number;
    newRow.insertCell(1).textContent = weight;
    newRow.insertCell(2).textContent = reps;
    newRow.insertCell(3).textContent = volume.toLocaleString('ru-RU');

    const deleteCell = newRow.insertCell(4);
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Удалить';
    deleteButton.classList.add('delete-btn');
    
    deleteButton.addEventListener('click', function() {
        totalVolume -= volume;
        totalReps -= reps;
        totalSets--;
        
        updateStats();
        historyTable.removeChild(newRow);
        renumberSets();
    });
    
    deleteCell.appendChild(deleteButton);
}

// Функция для перенумерации подходов после удаления
function renumberSets() {
    const rows = historyTable.rows;
    setNumber = rows.length;
    for (let i = 0; i < rows.length; i++) {
        rows[i].cells[0].textContent = i + 1;
    }
}

// Функция для полного сброса статистики
function resetAll() {
    if (confirm('Вы уверены, что хотите сбросить всю статистику?')) {
        totalVolume = 0;
        totalReps = 0;
        totalSets = 0;
        setNumber = 0;
        
        updateStats();
        
        while (historyTable.firstChild) {
            historyTable.removeChild(historyTable.firstChild);
        }
        
        weightInput.value = '';
        repsInput.value = '1';
        setsInput.value = '1';
        weightInput.focus();
    }
}

// Назначаем обработчики событий
addSetButton.addEventListener('click', addSet);
resetButton.addEventListener('click', resetAll);

// Добавляем возможность нажимать Enter для добавления подхода
weightInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') addSet();
});

repsInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') addSet();
});

setsInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') addSet();
});

// Инициализация
window.onload = function() {
    showPage(homePage);
    updateStats();
};