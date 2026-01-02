// Marisehat - JavaScript untuk website kesehatan

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    // Set tahun copyright
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Inisialisasi komponen
    initNavigation();
    initHabitTracker();
    initTicTacToe();
    initBackToTop();
    
    // Tambahkan animasi saat halaman dibuka
    addPageLoadAnimations();
});

// Fungsi untuk navigasi
function initNavigation() {
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.querySelector('nav');
    const navLinks = document.querySelectorAll('nav a');
    
    // Toggle menu mobile
    menuToggle.addEventListener('click', function() {
        nav.classList.toggle('active');
        menuToggle.innerHTML = nav.classList.contains('active') ? 
            '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });
    
    // Tutup menu saat link diklik (untuk mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            nav.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            
            // Update active class
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Smooth scroll untuk anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Fungsi untuk tracker kebiasaan sehat
function initHabitTracker() {
    const waterCounter = document.getElementById('water-counter');
    const waterProgress = document.getElementById('water-progress');
    const exerciseToggle = document.getElementById('exercise-toggle');
    const motivationBox = document.getElementById('motivation-box');
    const motivationText = document.getElementById('motivation-text');
    
    let waterGlasses = 0;
    let exerciseDone = false;
    let sleepQuality = null;
    
    // Event listener untuk tombol minum air
    document.querySelectorAll('.btn-habit').forEach(button => {
        button.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            const habit = this.closest('.checklist-item').getAttribute('data-habit');
            
            if (habit === 'minum-air') {
                if (action === 'increase' && waterGlasses < 8) {
                    waterGlasses++;
                } else if (action === 'decrease' && waterGlasses > 0) {
                    waterGlasses--;
                }
                
                updateWaterTracker();
            }
        });
    });
    
    // Event listener untuk toggle olahraga
    exerciseToggle.addEventListener('click', function() {
        exerciseDone = !exerciseDone;
        this.classList.toggle('active');
        
        const toggleText = this.querySelector('.toggle-text');
        toggleText.textContent = exerciseDone ? 'Sudah' : 'Belum';
        
        updateMotivation();
    });
    
    // Event listener untuk radio button tidur
    document.querySelectorAll('input[name="sleep"]').forEach(radio => {
        radio.addEventListener('change', function() {
            sleepQuality = this.value;
            updateMotivation();
        });
    });
    
    // Fungsi untuk update tracker air minum
    function updateWaterTracker() {
        waterCounter.textContent = waterGlasses;
        const progressPercent = (waterGlasses / 8) * 100;
        waterProgress.style.width = `${progressPercent}%`;
        
        // Update warna progress bar berdasarkan progress
        if (progressPercent < 30) {
            waterProgress.style.backgroundColor = 'var(--danger-color)';
        } else if (progressPercent < 70) {
            waterProgress.style.backgroundColor = 'var(--warning-color)';
        } else {
            waterProgress.style.backgroundColor = 'var(--success-color)';
        }
        
        updateMotivation();
    }
    
    // Fungsi untuk update pesan motivasi
    function updateMotivation() {
        let messages = [];
        
        // Pesan berdasarkan air minum
        if (waterGlasses === 0) {
            messages.push("Jangan lupa minum air hari ini! Tubuhmu butuh hidrasi.");
        } else if (waterGlasses < 4) {
            messages.push("Bagus sudah minum " + waterGlasses + " gelas air! Lanjutkan sampai 8 gelas.");
        } else if (waterGlasses < 8) {
            messages.push("Hebat! Sudah " + waterGlasses + " gelas air. Tinggal " + (8 - waterGlasses) + " gelas lagi!");
        } else {
            messages.push("Luar biasa! Target 8 gelas air sudah tercapai. Pertahankan!");
        }
        
        // Pesan berdasarkan olahraga
        if (exerciseDone) {
            messages.push("Sangat baik! Olahraga rutin membuat tubuh dan pikiran sehat.");
        } else {
            messages.push("Luangkan waktu 15-30 menit untuk olahraga ringan hari ini.");
        }
        
        // Pesan berdasarkan tidur
        if (sleepQuality === 'kurang') {
            messages.push("Coba tidur lebih awal malam ini. Tidur cukup penting untuk kesehatan.");
        } else if (sleepQuality === 'cukup') {
            messages.push("Tidur cukup sangat baik untuk pemulihan tubuh. Pertahankan!");
        } else if (sleepQuality === 'lebih') {
            messages.push("Tidur berlebihan juga tidak baik. Coba bangun lebih pagi dan beraktivitas.");
        }
        
        // Pilih pesan secara acak
        const randomIndex = Math.floor(Math.random() * messages.length);
        motivationText.textContent = messages[randomIndex];
        
        // Animasi untuk motivasi box
        motivationBox.style.animation = 'none';
        setTimeout(() => {
            motivationBox.style.animation = 'pulse 2s infinite';
        }, 10);
    }
    
    // Inisialisasi tracker
    updateWaterTracker();
}

// Fungsi untuk game Tic Tac Toe
function initTicTacToe() {
    const gameBoard = document.getElementById('tic-tac-toe');
    const resetButton = document.getElementById('reset-game');
    const resetScoresButton = document.getElementById('reset-scores');
    const playerTurnElement = document.getElementById('player-turn');
    const gameMessageElement = document.getElementById('game-message');
    
    const scoreXElement = document.getElementById('score-x');
    const scoreOElement = document.getElementById('score-o');
    const scoreTieElement = document.getElementById('score-tie');
    
    let currentPlayer = 'X';
    let gameBoardState = ['', '', '', '', '', '', '', '', ''];
    let gameActive = true;
    let scores = {
        X: 0,
        O: 0,
        tie: 0
    };
    
    // Pola kemenangan dalam Tic Tac Toe
    const winningPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Baris
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Kolom
        [0, 4, 8], [2, 4, 6]             // Diagonal
    ];
    
    // Inisialisasi papan permainan
    function initializeGameBoard() {
        gameBoard.innerHTML = '';
        
        for (let i = 0; i < 9; i++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.setAttribute('data-index', i);
            cell.addEventListener('click', () => handleCellClick(i));
            gameBoard.appendChild(cell);
        }
        
        updatePlayerTurn();
    }
    
    // Handle klik pada sel
    function handleCellClick(index) {
        // Cek apakah sel sudah terisi atau game sudah selesai
        if (gameBoardState[index] !== '' || !gameActive) return;
        
        // Update state papan
        gameBoardState[index] = currentPlayer;
        
        // Update tampilan
        const cell = gameBoard.children[index];
        cell.textContent = currentPlayer;
        cell.classList.add(currentPlayer.toLowerCase());
        
        // Cek apakah ada pemenang atau seri
        if (checkWin()) {
            endGame(false);
        } else if (checkTie()) {
            endGame(true);
        } else {
            // Ganti pemain
            currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
            updatePlayerTurn();
        }
    }
    
    // Cek apakah ada pemenang
    function checkWin() {
        for (const pattern of winningPatterns) {
            const [a, b, c] = pattern;
            
            if (
                gameBoardState[a] &&
                gameBoardState[a] === gameBoardState[b] &&
                gameBoardState[a] === gameBoardState[c]
            ) {
                // Highlight sel yang menang
                pattern.forEach(index => {
                    gameBoard.children[index].classList.add('win');
                });
                
                return true;
            }
        }
        
        return false;
    }
    
    // Cek apakah seri
    function checkTie() {
        return !gameBoardState.includes('');
    }
    
    // Akhiri permainan
    function endGame(isTie) {
        gameActive = false;
        
        if (isTie) {
            scores.tie++;
            showMessage("Game Seri! Coba lagi!", "tie");
        } else {
            scores[currentPlayer]++;
            showMessage(`Pemain <span class="player-${currentPlayer.toLowerCase()}">${currentPlayer}</span> Menang!`, "win");
        }
        
        updateScores();
    }
    
    // Tampilkan pesan game
    function showMessage(message, type) {
        gameMessageElement.innerHTML = message;
        gameMessageElement.className = `game-message show ${type}`;
        
        // Sembunyikan pesan setelah 3 detik
        setTimeout(() => {
            gameMessageElement.classList.remove('show');
        }, 3000);
    }
    
    // Update giliran pemain
    function updatePlayerTurn() {
        const playerSpan = playerTurnElement.querySelector('span');
        playerSpan.textContent = currentPlayer;
        playerSpan.className = `player-${currentPlayer.toLowerCase()}`;
    }
    
    // Update skor
    function updateScores() {
        scoreXElement.textContent = scores.X;
        scoreOElement.textContent = scores.O;
        scoreTieElement.textContent = scores.tie;
    }
    
    // Reset game
    function resetGame() {
        gameBoardState = ['', '', '', '', '', '', '', '', ''];
        gameActive = true;
        currentPlayer = 'X';
        
        // Reset tampilan sel
        Array.from(gameBoard.children).forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('x', 'o', 'win');
        });
        
        updatePlayerTurn();
        gameMessageElement.classList.remove('show');
    }
    
    // Reset semua skor
    function resetScores() {
        scores = { X: 0, O: 0, tie: 0 };
        updateScores();
        resetGame();
    }
    
    // Event listener untuk tombol reset
    resetButton.addEventListener('click', resetGame);
    resetScoresButton.addEventListener('click', resetScores);
    
    // Inisialisasi game
    initializeGameBoard();
}

// Fungsi untuk tombol kembali ke atas
function initBackToTop() {
    const backToTopButton = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });
}

// Fungsi untuk animasi saat halaman dibuka
function addPageLoadAnimations() {
    // Animasi untuk elemen hero
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            heroContent.style.transition = 'opacity 1s ease, transform 1s ease';
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 300);
    }
    
    if (heroImage) {
        heroImage.style.opacity = '0';
        heroImage.style.transform = 'translateX(30px)';
        
        setTimeout(() => {
            heroImage.style.transition = 'opacity 1s ease 0.3s, transform 1s ease 0.3s';
            heroImage.style.opacity = '1';
            heroImage.style.transform = 'translateX(0)';
        }, 500);
    }
    
    // Animasi untuk card artikel
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 800 + (index * 100));
    });
}