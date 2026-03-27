const movies = [
    {
        title: "Avatar: Fire and Ash",
        image: "https://media.themoviedb.org/t/p/w440_and_h660_face/bRBeSHfGHwkEpImlhxPmOcUsaeg.jpg",
        description: "Jake Sully and Neytiri must protect their family and fight a worthy foe in this thrilling conclusion to the Avatar trilogy. Premiering December 19, 2025.",
        showtimes: ["10:00 AM", "2:00 PM", "6:00 PM", "9:00 PM"]
    },
    {
        title: "The Fantastic 4: First Steps",
        image: "https://media.themoviedb.org/t/p/w440_and_h660_face/nf5qaSEvyYSNeFH0YhSs5EsBLX9.jpg",
        description: "Four young outsiders teleport to an alternate and dangerous universe which alters their physical form in shocking ways. Premiering July 25, 2025.",
        showtimes: ["11:00 AM", "3:00 PM", "7:00 PM"]
    },
    {
        title: "Thunderbolts*",
        image: "https://media.themoviedb.org/t/p/w440_and_h660_face/hqcexYHbiTBfDIdDWxrxPtVndBX.jpg",
        description: "A group of anti-heroes with checkered pasts must unite to pull off a heist. Premiering May 1, 2025.",
        showtimes: ["12:00 PM", "4:00 PM", "8:00 PM"]
    }
];

let selectedMovie = null;
let selectedShowtime = null;
let selectedSeats = [];
let seatGrid = [];

document.addEventListener('DOMContentLoaded', () => {
    loadMovies();
    setupEventListeners();
});

function loadMovies() {
    const container = document.getElementById('movies-container');
    movies.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
            <img src="${movie.image}" alt="${movie.title}">
            <h3>${movie.title}</h3>
            <p>${movie.description}</p>
            <div>
                ${movie.showtimes.map(time => `<button class="showtime-btn" data-movie="${movie.title}" data-time="${time}">${time}</button>`).join('')}
            </div>
        `;
        container.appendChild(card);
    });
}

function setupEventListeners() {
    document.getElementById('home-btn').addEventListener('click', showHome);
    document.getElementById('book-tickets-btn').addEventListener('click', proceedToBilling);
    document.getElementById('payment-form').addEventListener('submit', completeBooking);

    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('showtime-btn')) {
            selectShowtime(e.target.dataset.movie, e.target.dataset.time);
        }
        if (e.target.classList.contains('seat') && e.target.classList.contains('available')) {
            toggleSeat(e.target);
        }
    });
}

function showHome() {
    document.getElementById('movie-list').classList.remove('hidden');
    document.getElementById('seat-selection').classList.add('hidden');
    document.getElementById('billing').classList.add('hidden');
    document.getElementById('confirmation').classList.add('hidden');
}

function selectShowtime(movieTitle, time) {
    selectedMovie = movies.find(m => m.title === movieTitle);
    selectedShowtime = time;
    selectedSeats = [];
    document.getElementById('selected-movie-title').textContent = `${movieTitle} at ${time}`;
    generateSeatGrid();
    updatePrice();
    document.getElementById('movie-list').classList.add('hidden');
    document.getElementById('seat-selection').classList.remove('hidden');
}

function generateSeatGrid() {
    seatGrid = Array(10).fill().map(() => Array(10).fill('available'));
    // Randomly occupy some seats
    for (let i = 0; i < 20; i++) {
        const row = Math.floor(Math.random() * 10);
        const col = Math.floor(Math.random() * 10);
        seatGrid[row][col] = 'occupied';
    }
    const grid = document.getElementById('seat-grid');
    grid.innerHTML = '';
    seatGrid.forEach((row, r) => {
        row.forEach((seat, c) => {
            const seatEl = document.createElement('div');
            seatEl.className = `seat ${seat}`;
            seatEl.dataset.row = r;
            seatEl.dataset.col = c;
            seatEl.textContent = `${String.fromCharCode(65 + r)}${c + 1}`;
            grid.appendChild(seatEl);
        });
    });
}

function toggleSeat(seatEl) {
    const row = parseInt(seatEl.dataset.row);
    const col = parseInt(seatEl.dataset.col);
    if (selectedSeats.some(([r, c]) => r === row && c === col)) {
        selectedSeats = selectedSeats.filter(([r, c]) => !(r === row && c === col));
        seatEl.classList.remove('selected');
        seatEl.classList.add('available');
    } else {
        selectedSeats.push([row, col]);
        seatEl.classList.remove('available');
        seatEl.classList.add('selected');
    }
    updatePrice();
}

function updatePrice() {
    const count = selectedSeats.length;
    let total = 0;
    selectedSeats.forEach(([r, c]) => {
        const price = r < 3 ? 150 : 100; // Premium first 3 rows ₹150, standard ₹100
        total += price;
    });
    document.getElementById('selected-seats-count').textContent = count;
    document.getElementById('total-price').textContent = `₹${total}`;
}

function proceedToBilling() {
    if (selectedSeats.length === 0) {
        alert('Please select at least one seat.');
        return;
    }
    const summary = document.getElementById('bill-summary');
    summary.innerHTML = `
        <p>Movie: ${selectedMovie.title}</p>
        <p>Showtime: ${selectedShowtime}</p>
        <p>Seats: ${selectedSeats.map(([r, c]) => `${String.fromCharCode(65 + r)}${c + 1}`).join(', ')}</p>
        <p>Total: ${document.getElementById('total-price').textContent}</p>
    `;
    document.getElementById('seat-selection').classList.add('hidden');
    document.getElementById('billing').classList.remove('hidden');
}

function completeBooking(e) {
    e.preventDefault();
    // Simulate payment
    alert('Payment successful! Booking confirmed.');
    document.getElementById('billing').classList.add('hidden');
    document.getElementById('confirmation').classList.remove('hidden');
}