const horas = document.getElementById('horas');
const minutos = document.getElementById('minutos');
const segundos = document.getElementById('segundos');
const buttonHabilitar = document.getElementById('habilitar');
const buttonParar = document.getElementById('parar');
const buttonCancelar = document.getElementById('cancelar');
const buttonFechar = document.getElementById('fechar');
const start_button = document.getElementById('start');
const editAlarme = document.getElementById('editarAlarme');
const overlay = document.getElementById('overlay');
const volumeSlider = document.getElementById('volume');
const volumeValue = document.getElementById('volume_value');
const hourInput = document.getElementById('hour_input');
const minutesInput = document.getElementById('minutes_input');
const alarmTitle = document.getElementById('alarm_title');
const repeatSound = document.getElementById('repeat_sound');

// Variáveis do alarme
let horaAlarme = 0;
let minutoAlarme = 0;
let repeatEnabled = false;
const audio = new Audio();
audio.src = 'assets/Extreme Alarm.mp3';

// Inicializa os eventos
document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    startClock();
    updateVolumeDisplay();
});

// Eventos
function initializeEventListeners() {
    buttonHabilitar.addEventListener('click', abrirJanela);
    buttonParar.addEventListener('click', stopAlarme);
    buttonCancelar.addEventListener('click', fecharJanela);
    buttonFechar.addEventListener('click', fecharJanela);
    start_button.addEventListener('click', agendarAlarme);
    
    // Volume control
    volumeSlider.addEventListener('input', updateVolumeDisplay);
    
    // Fechar modal ao apertar Esc
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && editAlarme.open) {
            fecharJanela();
        }
    });
    
    // Enter key para iniciar alarme
    start_button.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            agendarAlarme();
        }
    });
    
    // Repetir som
    repeatSound.addEventListener('change', (e) => {
        repeatEnabled = e.target.checked;
    });
    
    // Fechar modal ao clicar fora
    overlay.addEventListener('click', fecharJanela);
}

// Função de relógio
function startClock() {
    setInterval(function() {
        let dateToday = new Date();
        let hr = dateToday.getHours();
        let min = dateToday.getMinutes();
        let sec = dateToday.getSeconds();

        // Formatar com zeros à esquerda
        if (hr < 10) hr = '0' + hr;
        if (min < 10) min = '0' + min;
        if (sec < 10) sec = '0' + sec;

        horas.textContent = hr;
        minutos.textContent = min;
        segundos.textContent = sec;

        // Verificar alarme
        if (horaAlarme !== 0 || minutoAlarme !== 0) {
            if (parseInt(hr) === horaAlarme && parseInt(min) === minutoAlarme && parseInt(sec) === 0) {
                tocarAlarme();
            }
        }

        // Atualizar volume
        audio.volume = volumeSlider.value;
    }, 1000);
}

// Função para atualizar display do volume
function updateVolumeDisplay() {
    const volumePercent = Math.round(volumeSlider.value * 100);
    volumeValue.textContent = volumePercent + '%';
    audio.volume = volumeSlider.value;
}

// Agendar alarme
function agendarAlarme() {
    const hoursValue = hourInput.value.trim();
    const minutesValue = minutesInput.value.trim();

    // Validação
    if (!hoursValue || !minutesValue) {
        alert('Por favor, preencha hora e minuto!');
        return;
    }

    const hours = parseInt(hoursValue);
    const mins = parseInt(minutesValue);

    if (hours < 0 || hours > 23 || mins < 0 || mins > 59) {
        alert('Hora ou minuto inválido!');
        return;
    }

    horaAlarme = hours;
    minutoAlarme = mins;
    repeatEnabled = repeatSound.checked;

    // Mostra o botão de parar
    buttonParar.classList.add('active');

    // Log do alarme agendado
    const title = alarmTitle.value || 'Alarme';
    console.log(`Alarme agendado: ${title} - ${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`);

    fecharJanela();
}

// Tocar alarme
function tocarAlarme() {
    audio.currentTime = 0;
    audio.play().catch(err => console.log('Erro ao tocar áudio:', err));

    if (repeatEnabled) {
        audio.loop = true;
    } else {
        audio.loop = false;
    }

    buttonParar.classList.add('active');
}

// Parar alarme
function stopAlarme() {
    audio.pause();
    audio.currentTime = 0;
    audio.loop = false;
    buttonParar.classList.remove('active');
    horaAlarme = 0;
    minutoAlarme = 0;
    
    
    // Limpar inputs
    hourInput.value = '';
    minutesInput.value = '';
    alarmTitle.value = '';
    repeatSound.checked = false;


    console.log(`Alarme parado.`);
}

// Abrir modal
function abrirJanela() {
    editAlarme.showModal();
    overlay.style.display = 'block';
    hourInput.focus();
}

// Fechar modal
function fecharJanela() {
    editAlarme.close();
    overlay.style.display = 'none';
}