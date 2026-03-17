// Global State
let currentPage = 'dashboard';
let selectedRoomForBooking = null;
let selectedDate = null;
let currentMonth = new Date(2026, 2); // March 2026

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    renderDashboard();
    showPage('dashboard');
});

// Navigation
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            showPage(page);
        });
    });
}

function showPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    const pageElement = document.getElementById(pageName + '-page');
    if (pageElement) {
        pageElement.classList.add('active');
    }

    // Update navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageName) {
            link.classList.add('active');
        }
    });

    currentPage = pageName;

    // Render page content
    switch(pageName) {
        case 'dashboard':
            renderDashboard();
            break;
        case 'search':
            renderSearch();
            break;
        case 'bookings':
            renderBookings();
            break;
        case 'calendar':
            renderCalendar();
            break;
        case 'admin':
            renderAdmin();
            break;
    }
}

// Dashboard
function renderDashboard() {
    renderOfficeMap();
    renderActiveBookings();
}

function renderOfficeMap() {
    const mapContainer = document.getElementById('officeMap');
    if (!mapContainer) return;

    mapContainer.innerHTML = '';

    rooms.forEach(room => {
        const roomBox = document.createElement('div');
        roomBox.className = `room-box ${room.status}`;
        roomBox.style.left = room.position.x + 'px';
        roomBox.style.top = room.position.y + 'px';
        roomBox.style.width = '120px';
        roomBox.style.height = '90px';

        roomBox.innerHTML = `
            <div class="room-name">${room.name}</div>
            <div>${room.capacity} мест</div>
            <div>Этаж ${room.floor}</div>
        `;

        roomBox.addEventListener('click', () => openBookingModal(room.id));

        mapContainer.appendChild(roomBox);
    });
}

function renderActiveBookings() {
    const container = document.getElementById('activeBookings');
    if (!container) return;

    const activeBookings = bookings.filter(b =>
        b.status === 'active' || b.status === 'pending-checkin'
    );

    if (activeBookings.length === 0) {
        container.innerHTML = '<p style="color: #666;">Нет активных бронирований</p>';
        return;
    }

    container.innerHTML = activeBookings.map(booking => `
        <div class="booking-card">
            <div class="booking-info">
                <div class="booking-room">${booking.roomName}</div>
                <div class="booking-details">
                    ${booking.dateFormatted} • ${booking.startTime} - ${booking.endTime}
                </div>
                <div class="booking-details">${booking.userName}</div>
            </div>
            <div class="booking-actions">
                ${booking.status === 'pending-checkin' ?
                    `<button class="btn btn-primary" onclick="checkInBooking('${booking.id}')">Check-in</button>` : ''}
                ${booking.status === 'active' ?
                    `<button class="btn btn-secondary" onclick="extendBooking('${booking.id}')">Продлить</button>` : ''}
                <button class="btn btn-secondary" onclick="cancelBooking('${booking.id}')">Отменить</button>
            </div>
        </div>
    `).join('');
}

// Search
function renderSearch() {
    // Set today's date
    const today = new Date();
    const dateInput = document.getElementById('searchDate');
    if (dateInput) {
        dateInput.valueAsDate = today;
    }

    // Render all rooms initially
    searchRooms();
}

function searchRooms() {
    const date = document.getElementById('searchDate')?.value;
    const startTime = document.getElementById('searchStartTime')?.value;
    const endTime = document.getElementById('searchEndTime')?.value;
    const capacity = document.getElementById('searchCapacity')?.value;
    const needsTV = document.getElementById('filterTV')?.checked;
    const needsWhiteboard = document.getElementById('filterWhiteboard')?.checked;
    const needsVideoConf = document.getElementById('filterVideoConf')?.checked;

    let filteredRooms = [...rooms];

    // Filter by capacity
    if (capacity) {
        filteredRooms = filteredRooms.filter(room => room.capacity >= parseInt(capacity));
    }

    // Filter by equipment
    if (needsTV) {
        filteredRooms = filteredRooms.filter(room =>
            room.equipment.some(eq => eq.includes('ТВ') || eq.includes('Проектор'))
        );
    }
    if (needsWhiteboard) {
        filteredRooms = filteredRooms.filter(room =>
            room.equipment.includes('Доска')
        );
    }
    if (needsVideoConf) {
        filteredRooms = filteredRooms.filter(room =>
            room.equipment.includes('Видеоконференция')
        );
    }

    renderSearchResults(filteredRooms);
}

function renderSearchResults(roomsToShow) {
    const container = document.getElementById('searchResults');
    if (!container) return;

    if (roomsToShow.length === 0) {
        container.innerHTML = '<p style="color: #666;">Комнаты не найдены</p>';
        return;
    }

    container.innerHTML = roomsToShow.map(room => `
        <div class="room-card" onclick="openBookingModal('${room.id}')">
            <div class="room-card-header">
                <div>
                    <h4>${room.name}</h4>
                    <div class="room-floor">Этаж ${room.floor}</div>
                </div>
                <span class="booking-status status-${room.status}">
                    ${room.status === 'available' ? 'Свободна' :
                      room.status === 'occupied' ? 'Занята' : 'Обслуживание'}
                </span>
            </div>
            <div class="room-capacity">👥 ${room.capacity} мест</div>
            <div class="room-equipment">
                ${room.equipment.map(eq =>
                    `<span class="equipment-tag">${equipmentIcons[eq] || '•'} ${eq}</span>`
                ).join('')}
            </div>
        </div>
    `).join('');
}

// Bookings
function renderBookings(filter = 'all') {
    const container = document.getElementById('bookingsList');
    if (!container) return;

    let filteredBookings = [...bookings];

    if (filter === 'active') {
        filteredBookings = bookings.filter(b => b.status === 'active' || b.status === 'pending-checkin');
    } else if (filter === 'upcoming') {
        filteredBookings = bookings.filter(b => b.status === 'upcoming');
    } else if (filter === 'past') {
        filteredBookings = bookings.filter(b => b.status === 'completed' || b.status === 'cancelled');
    }

    // Filter by current user
    filteredBookings = filteredBookings.filter(b => b.userId === currentUser.id);

    if (filteredBookings.length === 0) {
        container.innerHTML = '<p style="color: #666;">Нет бронирований</p>';
        return;
    }

    container.innerHTML = filteredBookings.map(booking => `
        <div class="booking-card">
            <div class="booking-info">
                <div class="booking-room">${booking.roomName}</div>
                <div class="booking-details">
                    ${booking.dateFormatted} • ${booking.startTime} - ${booking.endTime}
                </div>
                <div class="booking-details">${booking.purpose}</div>
                <div class="booking-details">Участников: ${booking.participants}</div>
                <span class="booking-status status-${booking.status}">
                    ${booking.status === 'active' ? 'Активна' :
                      booking.status === 'pending-checkin' ? 'Ожидает check-in' :
                      booking.status === 'upcoming' ? 'Предстоящая' :
                      booking.status === 'completed' ? 'Завершена' : 'Отменена'}
                </span>
            </div>
            <div class="booking-actions">
                ${booking.status === 'pending-checkin' ?
                    `<button class="btn btn-primary" onclick="checkInBooking('${booking.id}')">Check-in</button>` : ''}
                ${booking.status === 'active' || booking.status === 'upcoming' ?
                    `<button class="btn btn-secondary" onclick="cancelBooking('${booking.id}')">Отменить</button>` : ''}
            </div>
        </div>
    `).join('');
}

function filterBookings(filter) {
    // Update active tab
    document.querySelectorAll('#bookings-page .tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');

    renderBookings(filter);
}

// Calendar
function renderCalendar() {
    const calendarContainer = document.getElementById('calendar');
    if (!calendarContainer) return;

    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    // Update month display
    const monthNames = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
                        'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
    document.getElementById('currentMonth').textContent = `${monthNames[month]} ${year}`;

    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let calendarHTML = '';

    // Day headers
    const dayNames = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
    dayNames.forEach(day => {
        calendarHTML += `<div style="text-align: center; font-weight: bold; padding: 0.5rem;">${day}</div>`;
    });

    // Empty cells before month starts
    for (let i = 0; i < firstDay; i++) {
        calendarHTML += '<div></div>';
    }

    // Days of month
    for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const dayBookings = getBookingsByDate(dateStr);
        const isSelected = selectedDate === dateStr;

        calendarHTML += `
            <div class="calendar-day ${isSelected ? 'selected' : ''} ${dayBookings.length > 0 ? 'has-bookings' : ''}"
                 onclick="selectCalendarDay('${dateStr}')">
                <div class="day-number">${day}</div>
                ${dayBookings.length > 0 ? `<div class="day-bookings-count">${dayBookings.length} броней</div>` : ''}
            </div>
        `;
    }

    calendarContainer.innerHTML = calendarHTML;

    // Show bookings for selected date
    if (selectedDate) {
        renderDayBookings(selectedDate);
    }
}

function changeMonth(delta) {
    currentMonth.setMonth(currentMonth.getMonth() + delta);
    renderCalendar();
}

function selectCalendarDay(dateStr) {
    selectedDate = dateStr;
    renderCalendar();
}

function renderDayBookings(dateStr) {
    const container = document.getElementById('dayBookingsList');
    if (!container) return;

    const dayBookings = getBookingsByDate(dateStr);

    if (dayBookings.length === 0) {
        container.innerHTML = '<p style="color: #666;">Нет бронирований на этот день</p>';
        return;
    }

    container.innerHTML = dayBookings.map(booking => `
        <div class="booking-card">
            <div class="booking-info">
                <div class="booking-room">${booking.roomName}</div>
                <div class="booking-details">${booking.startTime} - ${booking.endTime}</div>
                <div class="booking-details">${booking.purpose}</div>
            </div>
        </div>
    `).join('');
}

// Admin
function renderAdmin() {
    showAdminTab('rooms');
}

function showAdminTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.classList.remove('active');
    });

    // Show selected tab
    const tabElement = document.getElementById(`admin-${tabName}`);
    if (tabElement) {
        tabElement.classList.add('active');
    }

    // Update tab buttons
    document.querySelectorAll('#admin-page .tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event?.target?.classList.add('active');

    // Render tab content
    switch(tabName) {
        case 'rooms':
            renderAdminRooms();
            break;
        case 'analytics':
            renderAdminAnalytics();
            break;
        case 'users':
            renderAdminUsers();
            break;
    }
}

function renderAdminRooms() {
    const container = document.getElementById('adminRoomsList');
    if (!container) return;

    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Название</th>
                    <th>Этаж</th>
                    <th>Вместимость</th>
                    <th>Статус</th>
                    <th>Оборудование</th>
                    <th>Действия</th>
                </tr>
            </thead>
            <tbody>
                ${rooms.map(room => `
                    <tr>
                        <td><strong>${room.name}</strong></td>
                        <td>${room.floor}</td>
                        <td>${room.capacity} мест</td>
                        <td>
                            <span class="booking-status status-${room.status}">
                                ${room.status === 'available' ? 'Доступна' :
                                  room.status === 'occupied' ? 'Занята' : 'Обслуживание'}
                            </span>
                        </td>
                        <td>${room.equipment.join(', ')}</td>
                        <td>
                            <button class="btn btn-secondary" onclick="editRoom('${room.id}')" style="padding: 0.5rem 1rem; font-size: 0.9rem;">
                                Редактировать
                            </button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function renderAdminAnalytics() {
    const canvas = document.getElementById('usageChart');
    if (!canvas) return;

    // Simple bar chart using canvas
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw chart
    const data = analytics.daily;
    const barWidth = width / data.length;
    const maxValue = Math.max(...data.map(d => d.bookings));

    ctx.fillStyle = '#555';
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;

    data.forEach((item, index) => {
        const barHeight = (item.bookings / maxValue) * (height - 40);
        const x = index * barWidth + 10;
        const y = height - barHeight - 20;

        // Draw bar
        ctx.fillRect(x, y, barWidth - 20, barHeight);
        ctx.strokeRect(x, y, barWidth - 20, barHeight);

        // Draw label
        ctx.fillStyle = '#666';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(item.day, x + (barWidth - 20) / 2, height - 5);
        ctx.fillText(item.bookings, x + (barWidth - 20) / 2, y - 5);

        ctx.fillStyle = '#555';
    });
}

function renderAdminUsers() {
    const container = document.getElementById('adminUsersList');
    if (!container) return;

    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Имя</th>
                    <th>Email</th>
                    <th>Телефон</th>
                    <th>Роль</th>
                    <th>Отдел</th>
                </tr>
            </thead>
            <tbody>
                ${users.map(user => `
                    <tr>
                        <td><strong>${user.name}</strong></td>
                        <td>${user.email}</td>
                        <td>${user.phone}</td>
                        <td>${user.role === 'employee' ? 'Сотрудник' :
                             user.role === 'office-manager' ? 'Руководитель' : 'IT-поддержка'}</td>
                        <td>${user.department}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// Modal Functions
function openBookingModal(roomId) {
    selectedRoomForBooking = roomId;
    const room = getRoomById(roomId);

    if (!room) return;

    const modal = document.getElementById('bookingModal');
    const modalInfo = document.getElementById('modalRoomInfo');

    if (room.status === 'maintenance') {
        showToast('Комната на обслуживании и недоступна для бронирования');
        return;
    }

    modalInfo.innerHTML = `
        <div style="background-color: #f5f5f5; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
            <h4 style="margin-bottom: 0.5rem;">${room.name}</h4>
            <div style="color: #666; font-size: 0.9rem;">
                Этаж ${room.floor} • ${room.capacity} мест<br>
                ${room.equipment.join(' • ')}
            </div>
        </div>
    `;

    // Set default date to today
    const today = new Date();
    document.getElementById('bookingDate').valueAsDate = today;

    modal.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('bookingModal');
    modal.classList.remove('active');
    selectedRoomForBooking = null;
    document.getElementById('bookingForm').reset();
}

function confirmBooking() {
    const date = document.getElementById('bookingDate').value;
    const startTime = document.getElementById('bookingStartTime').value;
    const endTime = document.getElementById('bookingEndTime').value;
    const purpose = document.getElementById('bookingPurpose').value;
    const participants = document.getElementById('bookingParticipants').value;

    if (!date || !startTime || !endTime || !purpose || !participants) {
        showToast('Пожалуйста, заполните все поля');
        return;
    }

    if (startTime >= endTime) {
        showToast('Время окончания должно быть позже времени начала');
        return;
    }

    const room = getRoomById(selectedRoomForBooking);

    // Create new booking (in real app, this would be sent to server)
    const newBooking = {
        id: 'booking-' + Date.now(),
        roomId: selectedRoomForBooking,
        roomName: room.name,
        userId: currentUser.id,
        userName: currentUser.name,
        date: date,
        dateFormatted: formatDate(date),
        startTime: startTime,
        endTime: endTime,
        purpose: purpose,
        participants: parseInt(participants),
        status: 'upcoming',
        checkedIn: false,
        createdAt: new Date().toISOString()
    };

    bookings.push(newBooking);

    showToast(`Комната "${room.name}" успешно забронирована на ${formatDate(date)}`);
    closeModal();

    // Refresh current page
    if (currentPage === 'dashboard') {
        renderDashboard();
    } else if (currentPage === 'bookings') {
        renderBookings();
    }
}

// Booking Actions
function checkInBooking(bookingId) {
    const booking = bookings.find(b => b.id === bookingId);
    if (booking) {
        booking.status = 'active';
        booking.checkedIn = true;
        showToast('Check-in выполнен успешно');
        renderDashboard();
        renderBookings();
    }
}

function extendBooking(bookingId) {
    showToast('Бронирование продлено на 30 минут');
}

function cancelBooking(bookingId) {
    if (confirm('Вы уверены, что хотите отменить это бронирование?')) {
        const booking = bookings.find(b => b.id === bookingId);
        if (booking) {
            booking.status = 'cancelled';
            showToast('Бронирование отменено');
            renderDashboard();
            renderBookings();
        }
    }
}

// Available Now
function showAvailableNow() {
    showPage('search');

    // Set current time
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    document.getElementById('searchDate').valueAsDate = now;
    document.getElementById('searchStartTime').value = `${hours}:${minutes}`;
    document.getElementById('searchEndTime').value = `${String(now.getHours() + 1).padStart(2, '0')}:${minutes}`;

    // Show only available rooms
    const availableRooms = rooms.filter(r => r.status === 'available');
    renderSearchResults(availableRooms);
}

// Admin Functions
function showAddRoomModal() {
    showToast('Функция добавления комнаты будет доступна в следующей версии');
}

function editRoom(roomId) {
    showToast('Функция редактирования комнаты будет доступна в следующей версии');
}

// Toast Notification
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('active');

    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// Utility to set today's date in inputs
function setTodayDate() {
    const today = new Date();
    const dateString = today.toISOString().split('T')[0];
    return dateString;
}
