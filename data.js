// Mock Data for Meeting Room Booking System

// Rooms Data
const rooms = [
    {
        id: 'room-1',
        name: 'Байтерек',
        floor: 5,
        capacity: 6,
        status: 'available',
        equipment: ['ТВ', 'Доска', 'Видеоконференция'],
        position: { x: 50, y: 50 }
    },
    {
        id: 'room-2',
        name: 'Хан-Шатыр',
        floor: 5,
        capacity: 12,
        status: 'occupied',
        equipment: ['Проектор', 'Доска', 'Видеоконференция', 'Микрофон'],
        position: { x: 200, y: 50 }
    },
    {
        id: 'room-3',
        name: 'Астана Опера',
        floor: 5,
        capacity: 4,
        status: 'available',
        equipment: ['ТВ', 'Доска'],
        position: { x: 350, y: 50 }
    },
    {
        id: 'room-4',
        name: 'Керуен',
        floor: 6,
        capacity: 8,
        status: 'available',
        equipment: ['ТВ', 'Видеоконференция'],
        position: { x: 50, y: 200 }
    },
    {
        id: 'room-5',
        name: 'Нур-Астана',
        floor: 6,
        capacity: 20,
        status: 'occupied',
        equipment: ['Проектор', 'Доска', 'Видеоконференция', 'Микрофон', 'Звук'],
        position: { x: 200, y: 200 }
    },
    {
        id: 'room-6',
        name: 'Алатау',
        floor: 6,
        capacity: 4,
        status: 'maintenance',
        equipment: ['ТВ', 'Доска'],
        position: { x: 350, y: 200 }
    }
];

// Bookings Data
const bookings = [
    {
        id: 'booking-1',
        roomId: 'room-2',
        roomName: 'Хан-Шатыр',
        userId: 'user-1',
        userName: 'Алексей Иванов',
        date: '2026-03-14',
        dateFormatted: '14 марта 2026',
        startTime: '14:00',
        endTime: '15:30',
        purpose: 'Планирование квартального спринта',
        participants: 10,
        status: 'active',
        checkedIn: true,
        createdAt: '2026-03-13T10:00:00'
    },
    {
        id: 'booking-2',
        roomId: 'room-5',
        roomName: 'Нур-Астана',
        userId: 'user-1',
        userName: 'Алексей Иванов',
        date: '2026-03-14',
        dateFormatted: '14 марта 2026',
        startTime: '16:00',
        endTime: '17:00',
        purpose: 'Презентация для клиента',
        participants: 15,
        status: 'pending-checkin',
        checkedIn: false,
        createdAt: '2026-03-12T14:00:00'
    },
    {
        id: 'booking-3',
        roomId: 'room-1',
        roomName: 'Байтерек',
        userId: 'user-2',
        userName: 'Дина Смагулова',
        date: '2026-03-15',
        dateFormatted: '15 марта 2026',
        startTime: '10:00',
        endTime: '11:00',
        purpose: 'Встреча команды разработки',
        participants: 5,
        status: 'upcoming',
        checkedIn: false,
        createdAt: '2026-03-13T16:00:00'
    },
    {
        id: 'booking-4',
        roomId: 'room-3',
        roomName: 'Астана Опера',
        userId: 'user-1',
        userName: 'Алексей Иванов',
        date: '2026-03-16',
        dateFormatted: '16 марта 2026',
        startTime: '14:00',
        endTime: '15:00',
        purpose: '1-на-1 встреча',
        participants: 2,
        status: 'upcoming',
        checkedIn: false,
        createdAt: '2026-03-14T09:00:00'
    },
    {
        id: 'booking-5',
        roomId: 'room-4',
        roomName: 'Керуен',
        userId: 'user-3',
        userName: 'Ержан Нурланов',
        date: '2026-03-13',
        dateFormatted: '13 марта 2026',
        startTime: '11:00',
        endTime: '12:00',
        purpose: 'Ретроспектива спринта',
        participants: 7,
        status: 'completed',
        checkedIn: true,
        createdAt: '2026-03-10T10:00:00'
    },
    {
        id: 'booking-6',
        roomId: 'room-1',
        roomName: 'Байтерек',
        userId: 'user-1',
        userName: 'Алексей Иванов',
        date: '2026-03-12',
        dateFormatted: '12 марта 2026',
        startTime: '15:00',
        endTime: '16:00',
        purpose: 'Обсуждение проекта',
        participants: 4,
        status: 'cancelled',
        checkedIn: false,
        createdAt: '2026-03-11T14:00:00'
    }
];

// Users Data
const users = [
    {
        id: 'user-1',
        name: 'Алексей Иванов',
        email: 'alexey.ivanov@company.kz',
        phone: '+77012345678',
        role: 'employee',
        department: 'Разработка',
        avatar: null
    },
    {
        id: 'user-2',
        name: 'Дина Смагулова',
        email: 'dina.smagulova@company.kz',
        phone: '+77012345679',
        role: 'office-manager',
        department: 'Администрация',
        avatar: null
    },
    {
        id: 'user-3',
        name: 'Ержан Нурланов',
        email: 'yerzhan.nurlanov@company.kz',
        phone: '+77012345680',
        role: 'employee',
        department: 'Продукт',
        avatar: null
    },
    {
        id: 'user-4',
        name: 'Асель Кенжебекова',
        email: 'asel.kenzhbekova@company.kz',
        phone: '+77012345681',
        role: 'it-support',
        department: 'IT',
        avatar: null
    }
];

// Analytics Data
const analytics = {
    monthly: {
        totalBookings: 156,
        averageUtilization: 72,
        noShowBookings: 12,
        averageRating: 3.8,
        topRooms: [
            { name: 'Нур-Астана', bookings: 45 },
            { name: 'Хан-Шатыр', bookings: 38 },
            { name: 'Керуен', bookings: 28 }
        ]
    },
    daily: [
        { day: 'Пн', bookings: 24 },
        { day: 'Вт', bookings: 28 },
        { day: 'Ср', bookings: 32 },
        { day: 'Чт', bookings: 30 },
        { day: 'Пт', bookings: 22 },
        { day: 'Сб', bookings: 8 },
        { day: 'Вс', bookings: 12 }
    ],
    hourly: [
        { hour: '08:00', utilization: 15 },
        { hour: '09:00', utilization: 45 },
        { hour: '10:00', utilization: 78 },
        { hour: '11:00', utilization: 85 },
        { hour: '12:00', utilization: 62 },
        { hour: '13:00', utilization: 40 },
        { hour: '14:00', utilization: 88 },
        { hour: '15:00', utilization: 92 },
        { hour: '16:00', utilization: 75 },
        { hour: '17:00', utilization: 60 },
        { hour: '18:00', utilization: 30 }
    ]
};

// Equipment Icons (Text-based for simplicity)
const equipmentIcons = {
    'ТВ': '📺',
    'Проектор': '📽️',
    'Доска': '📋',
    'Видеоконференция': '🎥',
    'Микрофон': '🎤',
    'Звук': '🔊'
};

// Utility Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

function formatTime(timeString) {
    return timeString;
}

function getRoomById(id) {
    return rooms.find(room => room.id === id);
}

function getBookingsByDate(date) {
    return bookings.filter(booking => booking.date === date);
}

function getBookingsByRoom(roomId) {
    return bookings.filter(booking => booking.roomId === roomId);
}

function getBookingsByUser(userId) {
    return bookings.filter(booking => booking.userId === userId);
}

function getBookingsByStatus(status) {
    return bookings.filter(booking => booking.status === status);
}

// Current user (for demo purposes)
const currentUser = users[0]; // Алексей Иванов
