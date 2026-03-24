// Activities configuration
const ACTIVITIES = [
    { id: 'weights', name: 'Weights', icon: '💪', points: 15 },
    { id: 'plank', name: 'Plank', icon: '🧘', points: 10 },
    { id: 'walking', name: 'Walking', icon: '🚶', points: 10 },
    { id: 'back', name: 'Back exercises', icon: '🏋️', points: 10 },
    { id: 'pelvic', name: 'Pelvic exercises', icon: '🤸', points: 10 },
    { id: 'reading', name: 'Read a chapter of a book', icon: '📚', points: 15 },
    { id: 'series', name: 'An episode of a nature/history series', icon: '📺', points: 10 },
    { id: 'tidy', name: 'Tidy the house', icon: '🧹', points: 15 },
    { id: 'vitamins', name: 'Vitamins', icon: '💊', points: 5 },
    { id: 'kids', name: 'One-on-one game time with the kids', icon: '👶', points: 20 },
    { id: 'dinner', name: 'Prepare a healthy dinner', icon: '🥗', points: 15 },
    { id: 'family-game', name: 'Call for a family game', icon: '🎮', points: 20 },
    { id: 'friends', name: 'Schedule a weekly get-together with friends', icon: '👥', points: 15 }
];

// Motivational Messages (shown when completing individual activities)
const MOTIVATIONAL_MESSAGES = [
    "You're crushing it! 🎉",
    "One step closer to greatness! 🌟",
    "You're on fire! 🔥",
    "Keep that momentum going! 💨",
    "Awesome work, superstar! ⭐",
    "You're unstoppable! 💪",
    "That's the spirit! 🎊",
    "Yes! Keep going! 🚀",
    "You're making it happen! ✨",
    "Boom! Another one down! 💥",
    "Look at you go! 🏃",
    "Nailed it! 🔨",
    "Cha-ching! Points in the bank! 💰",
    "Who's awesome? YOU'RE awesome! 🦸",
    "Victory is yours! ⚔️",
    "You're a wellness ninja! 🥷",
    "Mic drop! 🎤",
    "Like a boss! 😎",
    "Winning! 🏅",
    "You just leveled up! 📈",
    "High five! ✋",
    "Crushing goals and taking names! 📝",
    "You're legendary! 🦄",
    "Unstoppable force activated! ⚡",
    "Smooth as butter! 🧈",
    "You're a rockstar! 🎸",
    "Nothing can stop you now! 🚂",
    "Champion move! 🏆",
    "Way to show up! 💪",
    "You're writing your success story! 📖"
];

// Streak Milestone Messages
const STREAK_MILESTONES = {
    3: {
        title: "3-Day Streak! 🔥",
        message: "Three days in a row! You're building a habit! Keep it going!",
        chant: "🎵 Three, three, three days strong! You're gonna keep it going all along! 🎵"
    },
    7: {
        title: "WEEK WARRIOR! 🏆",
        message: "A WHOLE WEEK! You're officially on a roll!",
        chant: "🎵 Seven days, oh what a sight! You're a wellness DYNAMITE! 💣 🎵"
    },
    14: {
        title: "TWO WEEK CHAMPION! 🎖️",
        message: "14 days strong! You're a habit-forming machine!",
        chant: "🎵 Two weeks down, you're flying high! Reaching for the sky! 🚀 🎵"
    },
    21: {
        title: "HABIT FORMED! 🧠",
        message: "21 days! Scientists say habits form in 21 days - YOU DID IT!",
        chant: "🎵 Twenty-one, you've won! Your new life has just begun! 🌅 🎵"
    },
    30: {
        title: "MONTH MASTER! 👑",
        message: "30 DAYS STRAIGHT! You're absolutely LEGENDARY!",
        chant: "🎵 Thirty days of pure SUCCESS! You're simply the BEST! 🏅 🎵"
    },
    50: {
        title: "FIFTY FANTASTIC DAYS! 🎆",
        message: "50 DAYS! You're not just on a streak - you're a lifestyle ICON!",
        chant: "🎵 Fifty days of power and might! You're a shining LIGHT! ✨ 🎵"
    },
    100: {
        title: "💯 CENTURY CLUB! 💯",
        message: "ONE HUNDRED DAYS!!! You are ABSOLUTELY UNSTOPPABLE!",
        chant: "🎵🎊 A HUNDRED DAYS! Hip hip HOORAY! You're the CHAMPION of the day! 🏆🎊 🎵"
    }
};

// Almost There Messages (one day away from milestone)
const ALMOST_THERE = {
    2: "Tomorrow makes 3! 🎯 You're SO close to your first streak milestone! Don't break the chain!",
    6: "One more day to a FULL WEEK! 📆 You got this! The finish line is in sight!",
    13: "13 days done! Tomorrow is TWO WEEKS! 🌟 You're on the edge of greatness!",
    20: "20 days! ONE more for the magic 21-day habit! 🎪 Scientists are watching! 🧪",
    29: "29 days! TOMORROW IS A MONTH! 🗓️ So close you can taste it!",
    49: "49 days! ONE away from FIFTY! 🎯 The big 5-0 awaits!",
    99: "99 DAYS! Tomorrow is the BIG 100! 💯 History in the making! LEGENDARY STATUS INCOMING!"
};

// Random Encouragement (shown periodically during streaks)
const STREAK_ENCOURAGEMENT = [
    "Your streak is 🔥! Keep the fire burning!",
    "Consistency is your superpower! 💪",
    "Day by day, you're building something amazing! 🏗️",
    "Your future self is HIGH-FIVING you right now! 🙌",
    "Habits are built one day at a time - you're NAILING it! 🔨",
    "The streak is real! Don't let go! 🎯",
    "You're proof that small steps lead to BIG changes! 👣",
    "Every day you show up is a WIN! 🏆",
    "Your dedication is INSPIRING! ✨",
    "Keep stacking those wins! 📚",
    "You're not just tracking - you're TRANSFORMING! 🦋",
    "Momentum is your friend - and you've got TONS of it! 🚂",
    "This streak is going in the history books! 📖",
    "You're the comeback kid, the never-quit legend! 🦸",
    "Slow and steady wins the race - you're WINNING! 🐢🏁",
    "Your consistency is LEGENDARY! 👑",
    "Each day is a brick - you're building a palace! 🏰",
    "The streak gods smile upon you! 😇",
    "You're making waves! 🌊",
    "Streak mode: ACTIVATED! ⚡"
];

// Perfect Day Celebrations (shown when all 13 activities are completed)
const PERFECT_DAY_MESSAGES = [
    {
        title: "🌟 PERFECT DAY! 🌟",
        message: "ALL 13 activities completed! You're a WELLNESS WARRIOR!",
        chant: "🎵 Perfect day, hip hip hooray! You crushed it in EVERY way! 🎉 🎵"
    },
    {
        title: "💎 FLAWLESS VICTORY! 💎",
        message: "13 out of 13! You didn't just win the day - you OWNED it!",
        chant: "🎵 Every single thing complete! You can't be beat! Sweet! 🍭 🎵"
    },
    {
        title: "🏆 CHAMPION STATUS! 🏆",
        message: "100% completion! You're setting the standard!",
        chant: "🎵 All done, every one! You're second to none! 🥇 🎵"
    },
    {
        title: "🎯 BULLSEYE! 🎯",
        message: "13/13! That's not luck, that's SKILL!",
        chant: "🎵 Hit every mark, crushed every task! Success is yours, you didn't even ask! 😎 🎵"
    },
    {
        title: "🦸 SUPERHERO MODE! 🦸",
        message: "You just completed EVERY. SINGLE. THING. Cape not included!",
        chant: "🎵 Faster than a speeding couch potato! You're the wellness desperado! 🤠 🎵"
    },
    {
        title: "🎪 GRAND SLAM! 🎪",
        message: "All 13! You hit it out of the park!",
        chant: "🎵 Boom boom boom! Watch them scatter! Perfect day - nothing else matter! 💥 🎵"
    },
    {
        title: "👑 ROYALTY ACHIEVED! 👑",
        message: "Bow down! Today you ruled your wellness kingdom!",
        chant: "🎵 King or Queen of the wellness scene! The best we've ever seen! 👸🤴 🎵"
    },
    {
        title: "🚀 TO THE MOON! 🚀",
        message: "Houston, we have ZERO problems! Perfect day achieved!",
        chant: "🎵 Blast off to success, no stress! You're simply the best-est! 🌙 🎵"
    },
    {
        title: "🎮 ACHIEVEMENT UNLOCKED! 🎮",
        message: "LEGENDARY COMPLETION! +50 Bonus Points!",
        chant: "🎵 Level up, power up, you're the champ-i-on! Keep this streak going on and on! 🕹️ 🎵"
    },
    {
        title: "🍰 PIECE OF CAKE! 🍰",
        message: "You made 13 tasks look EASY! (But we know it wasn't!)",
        chant: "🎵 Easy peasy lemon squeezy! Wellness made it look so breezy! 🍋 🎵"
    },
    {
        title: "🔥 ON FIRE! 🔥",
        message: "Someone call the fire department! You're TOO HOT!",
        chant: "🎵 Sizzle sizzle, you're on a roll! Perfect day achieved, body and soul! 🧯 🎵"
    },
    {
        title: "🎨 MASTERPIECE! 🎨",
        message: "Today was your canvas and you painted it PERFECT!",
        chant: "🎵 Mona Lisa? Nah, you're better! Wellness artist, goal-setter! 🖼️ 🎵"
    },
    {
        title: "🌮 TACO BOUT SUCCESS! 🌮",
        message: "13/13! That's nacho average day - that's YOUR day!",
        chant: "🎵 Guac-ing through life like a star! You're the salsa to our chip, you've come so far! 🥑 🎵"
    },
    {
        title: "🎯 TRIPLE CROWN! 🎯",
        message: "Exercise? Check! Family time? Check! Self-care? CHECK!",
        chant: "🎵 Check check check, you're a perfect wreck... of AWESOMENESS! 💪 🎵"
    },
    {
        title: "🦄 UNICORN STATUS! 🦄",
        message: "Rare. Magical. Perfect. That's YOU today!",
        chant: "🎵 Sparkle sparkle, shine so bright! Perfect day, pure delight! ✨ 🎵"
    },
    {
        title: "🎪 CIRCUS MASTER! 🎪",
        message: "Juggling 13 tasks? You didn't drop a single one!",
        chant: "🎵 Ladies and gentlemen, step right up! Watch this star fill their wellness cup! 🎭 🎵"
    },
    {
        title: "🍕 EXTRA CHEESE! 🍕",
        message: "That perfect day was EXTRA! Like cheese on pizza!",
        chant: "🎵 Cheesy jokes aside, you're doing great! 13/13 - now celebrate! 🧀 🎵"
    },
    {
        title: "🎸 ROCK LEGEND! 🎸",
        message: "You didn't just play today - you SHREDDED it!",
        chant: "🎵 We will, we will ROCK YOU! Perfect day breakthrough! 🤘 🎵"
    },
    {
        title: "🌈 RAINBOW COMPLETE! 🌈",
        message: "Every color, every task - you found your pot of gold!",
        chant: "🎵 Somewhere over the wellness rainbow, you fly high! Perfect day pie in the sky! ☁️ 🎵"
    },
    {
        title: "🎯 HOLE IN ONE! 🎯",
        message: "FORE! You just aced today like a pro golfer!",
        chant: "🎵 Swing and a hit, every single bit! You're the wellness MVP, we must admit! ⛳ 🎵"
    }
];

// State
let currentDate = new Date();
let currentMonth = new Date();
let data = loadData();

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    renderActivities();
    renderCalendar();
    updateStats();
    setupEventListeners();
    updateDateDisplay();
}

function setupEventListeners() {
    // Date navigation
    document.getElementById('prevDay').addEventListener('click', () => changeDate(-1));
    document.getElementById('nextDay').addEventListener('click', () => changeDate(1));

    // Month navigation
    document.getElementById('prevMonth').addEventListener('click', () => changeMonth(-1));
    document.getElementById('nextMonth').addEventListener('click', () => changeMonth(1));
}

function changeDate(days) {
    currentDate.setDate(currentDate.getDate() + days);
    updateDateDisplay();
    renderActivities();
}

function changeMonth(months) {
    currentMonth.setMonth(currentMonth.getMonth() + months);
    renderCalendar();
}

function updateDateDisplay() {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('currentDate').textContent = currentDate.toLocaleDateString('en-US', options);

    // Disable next button if future date
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const current = new Date(currentDate);
    current.setHours(0, 0, 0, 0);
    document.getElementById('nextDay').disabled = current >= today;
}

function renderActivities() {
    const dateKey = getDateKey(currentDate);
    const dayData = data[dateKey] || {};
    const activitiesList = document.getElementById('activitiesList');

    activitiesList.innerHTML = '';

    ACTIVITIES.forEach(activity => {
        const item = document.createElement('div');
        item.className = 'activity-item';
        if (dayData[activity.id]) {
            item.classList.add('completed');
        }

        item.innerHTML = `
            <div class="activity-checkbox"></div>
            <div class="activity-info">
                <div class="activity-name">${activity.icon} ${activity.name}</div>
                <div class="activity-points">+${activity.points} points</div>
            </div>
        `;

        item.addEventListener('click', () => toggleActivity(activity.id));
        activitiesList.appendChild(item);
    });

    updateProgress();
    updateStats();
}

function toggleActivity(activityId) {
    const dateKey = getDateKey(currentDate);
    if (!data[dateKey]) {
        data[dateKey] = {};
    }

    const wasCompleted = data[dateKey][activityId];
    data[dateKey][activityId] = !data[dateKey][activityId];
    saveData();

    const oldStreak = calculateStreak();

    renderActivities();
    renderCalendar();

    // Add celebration animation
    const activityElement = event.currentTarget;
    if (data[dateKey][activityId]) {
        activityElement.classList.add('just-completed');
        setTimeout(() => activityElement.classList.remove('just-completed'), 500);

        // Show random motivational message
        showQuickMessage(getRandomMessage(MOTIVATIONAL_MESSAGES));

        // Check if perfect day achieved
        const completed = Object.values(data[dateKey]).filter(v => v).length;
        if (completed === ACTIVITIES.length) {
            setTimeout(() => {
                const perfectMsg = getRandomMessage(PERFECT_DAY_MESSAGES);
                showCelebration(perfectMsg.title, perfectMsg.message, perfectMsg.chant);
            }, 800);
        }
    }

    // Check for streak milestones
    const newStreak = calculateStreak();
    if (newStreak > oldStreak && STREAK_MILESTONES[newStreak]) {
        setTimeout(() => {
            const milestone = STREAK_MILESTONES[newStreak];
            showCelebration(milestone.title, milestone.message, milestone.chant);
        }, 1500);
    }

    // Check for "almost there" messages
    if (ALMOST_THERE[newStreak]) {
        setTimeout(() => {
            showQuickMessage(ALMOST_THERE[newStreak]);
        }, 2000);
    }

    // Show streak encouragement at certain milestones (4, 5, 10, 15, 25, 40, 60, 75, 90, etc.)
    const encouragementDays = [4, 5, 10, 15, 25, 40, 60, 75, 90];
    if (newStreak > oldStreak && encouragementDays.includes(newStreak)) {
        setTimeout(() => {
            showQuickMessage(getRandomMessage(STREAK_ENCOURAGEMENT));
        }, 2500);
    }
}

function getRandomMessage(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function showQuickMessage(message) {
    const existing = document.querySelector('.quick-message');
    if (existing) existing.remove();

    const msg = document.createElement('div');
    msg.className = 'quick-message';
    msg.textContent = message;
    document.body.appendChild(msg);

    setTimeout(() => msg.classList.add('show'), 10);
    setTimeout(() => {
        msg.classList.remove('show');
        setTimeout(() => msg.remove(), 300);
    }, 2000);
}

function showCelebration(title, message, chant) {
    const modal = document.getElementById('celebrationModal');
    document.getElementById('celebrationTitle').textContent = title;
    document.getElementById('celebrationMessage').textContent = message;
    document.getElementById('celebrationChant').textContent = chant;
    modal.classList.add('show');
}

function closeCelebration() {
    const modal = document.getElementById('celebrationModal');
    modal.classList.remove('show');
}

function updateProgress() {
    const dateKey = getDateKey(currentDate);
    const dayData = data[dateKey] || {};
    const completed = Object.values(dayData).filter(v => v).length;
    const total = ACTIVITIES.length;
    const percentage = (completed / total) * 100;

    document.getElementById('progressBar').style.width = `${percentage}%`;
    document.getElementById('progressText').textContent = `${completed}/${total} completed`;

    // Update today's points
    const todayPoints = calculateDayPoints(dateKey);
    document.getElementById('todayPoints').textContent = todayPoints;

    // Update total points
    const totalPoints = calculateTotalPoints();
    document.getElementById('totalPoints').textContent = totalPoints;

    // Update streak
    const streak = calculateStreak();
    document.getElementById('streak').textContent = streak;
}

function calculateDayPoints(dateKey) {
    const dayData = data[dateKey] || {};
    let points = 0;

    ACTIVITIES.forEach(activity => {
        if (dayData[activity.id]) {
            points += activity.points;
        }
    });

    // Bonus for completing all activities
    const completed = Object.values(dayData).filter(v => v).length;
    if (completed === ACTIVITIES.length) {
        points += 50; // Perfect day bonus!
    }

    return points;
}

function calculateTotalPoints() {
    let total = 0;
    Object.keys(data).forEach(dateKey => {
        total += calculateDayPoints(dateKey);
    });
    return total;
}

function calculateStreak() {
    let streak = 0;
    let checkDate = new Date();
    checkDate.setHours(0, 0, 0, 0);

    while (true) {
        const dateKey = getDateKey(checkDate);
        const dayData = data[dateKey] || {};
        const completed = Object.values(dayData).filter(v => v).length;

        if (completed > 0) {
            streak++;
            checkDate.setDate(checkDate.getDate() - 1);
        } else {
            break;
        }
    }

    return streak;
}

function renderCalendar() {
    const calendar = document.getElementById('calendar');
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    // Update month/year display
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                       'July', 'August', 'September', 'October', 'November', 'December'];
    document.getElementById('monthYear').textContent = `${monthNames[month]} ${year}`;

    // Clear calendar
    calendar.innerHTML = '';

    // Add day headers
    const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    dayHeaders.forEach(day => {
        const header = document.createElement('div');
        header.className = 'calendar-day header';
        header.textContent = day;
        calendar.appendChild(header);
    });

    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    // Add previous month's days
    for (let i = firstDay - 1; i >= 0; i--) {
        const day = daysInPrevMonth - i;
        const date = new Date(year, month - 1, day);
        addCalendarDay(calendar, date, true);
    }

    // Add current month's days
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        addCalendarDay(calendar, date, false);
    }

    // Add next month's days to fill grid
    const totalCells = calendar.children.length - 7; // Subtract headers
    const remainingCells = 35 - totalCells; // 5 weeks * 7 days
    for (let day = 1; day <= remainingCells; day++) {
        const date = new Date(year, month + 1, day);
        addCalendarDay(calendar, date, true);
    }
}

function addCalendarDay(calendar, date, isOtherMonth) {
    const dayElement = document.createElement('div');
    dayElement.className = 'calendar-day';

    if (isOtherMonth) {
        dayElement.classList.add('other-month');
    }

    // Check if it's today
    const today = new Date();
    if (date.toDateString() === today.toDateString()) {
        dayElement.classList.add('today');
    }

    // Check if there's data for this day
    const dateKey = getDateKey(date);
    const dayData = data[dateKey] || {};
    const completed = Object.values(dayData).filter(v => v).length;

    if (completed > 0) {
        dayElement.classList.add('has-data');

        // Check if it's a perfect day
        if (completed === ACTIVITIES.length) {
            dayElement.classList.add('perfect-day');
        }

        const percentage = Math.round((completed / ACTIVITIES.length) * 100);
        dayElement.innerHTML = `
            <div>${date.getDate()}</div>
            <div class="day-completion">${percentage}%</div>
        `;
    } else {
        dayElement.textContent = date.getDate();
    }

    dayElement.addEventListener('click', () => {
        currentDate = new Date(date);
        updateDateDisplay();
        renderActivities();
    });

    calendar.appendChild(dayElement);
}

function updateStats() {
    // Completion rate
    const totalDays = Object.keys(data).length;
    const perfectDays = Object.keys(data).filter(dateKey => {
        const dayData = data[dateKey];
        const completed = Object.values(dayData).filter(v => v).length;
        return completed === ACTIVITIES.length;
    }).length;

    const completionRate = totalDays > 0 ? Math.round((perfectDays / totalDays) * 100) : 0;
    document.getElementById('completionRate').textContent = `${completionRate}%`;

    // Best streak
    let bestStreak = 0;
    let currentStreakCalc = 0;

    // Get all dates and sort them
    const allDates = Object.keys(data).sort();

    for (let i = 0; i < allDates.length; i++) {
        const dayData = data[allDates[i]];
        const completed = Object.values(dayData).filter(v => v).length;

        if (completed > 0) {
            currentStreakCalc++;
            bestStreak = Math.max(bestStreak, currentStreakCalc);
        } else {
            currentStreakCalc = 0;
        }
    }

    document.getElementById('bestStreak').textContent = bestStreak;

    // Total active days
    document.getElementById('totalDays').textContent = totalDays;
}

// Data persistence
function getDateKey(date) {
    return date.toISOString().split('T')[0];
}

function saveData() {
    localStorage.setItem('dailyTrackerData', JSON.stringify(data));
}

function loadData() {
    const saved = localStorage.getItem('dailyTrackerData');
    return saved ? JSON.parse(saved) : {};
}

// Service Worker for offline support (optional)
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {
        // Service worker not available, app will still work
    });
}
