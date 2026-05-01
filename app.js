// MorseCoder — Morse Code Translator
const MORSE = {'A':'.-','B':'-...','C':'-.-.','D':'-..','E':'.','F':'..-.','G':'--.','H':'....','I':'..','J':'.---','K':'-.-','L':'.-..','M':'--','N':'-.','O':'---','P':'.--.','Q':'--.-','R':'.-.','S':'...','T':'-','U':'..-','V':'...-','W':'.--','X':'-..-','Y':'-.--','Z':'--..','0':'-----','1':'.----','2':'..---','3':'...--','4':'....-','5':'.....','6':'-....','7':'--...','8':'---..','9':'----.','.'  :'.-.-.-',','  :'--..--','?'  :'..--..','!'  :'-.-.--','/':'-..-.','-':'-....-','(':'-.--.',')'  :'-.--.-','&':'.-...',':':'---...',';':'-.-.-.','=':'-...-','+':'.-.-.','@':'.--.-.'};
const REVERSE = Object.fromEntries(Object.entries(MORSE).map(([k,v]) => [v, k]));
let mode = 'encode';

function setMode(m) { mode = m; document.getElementById('mode-encode').classList.toggle('active', m==='encode'); document.getElementById('mode-decode').classList.toggle('active', m==='decode'); translate(); }

function translate() {
    const input = document.getElementById('input').value;
    let output;
    if (mode === 'encode') {
        output = input.toUpperCase().split('').map(c => c === ' ' ? '/' : MORSE[c] || '').filter(Boolean).join(' ');
    } else {
        output = input.split(' / ').map(word => word.split(' ').map(c => REVERSE[c] || '').join('')).join(' ');
    }
    document.getElementById('output').value = output;
}

function playMorse() {
    const morse = mode === 'encode' ? document.getElementById('output').value : document.getElementById('input').value;
    if (!morse) return;
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    let time = ctx.currentTime;
    const dot = 0.08, dash = 0.24, gap = 0.08, letterGap = 0.24;
    
    for (const char of morse) {
        if (char === '.' || char === '-') {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain); gain.connect(ctx.destination);
            osc.frequency.value = 700; osc.type = 'sine';
            osc.start(time);
            const dur = char === '.' ? dot : dash;
            osc.stop(time + dur);
            time += dur + gap;
        } else if (char === ' ') { time += letterGap; }
        else if (char === '/') { time += letterGap * 2; }
    }
}

function renderRef() {
    document.getElementById('ref-grid').innerHTML = Object.entries(MORSE).slice(0, 36).map(([c, m]) =>
        `<div class="ref-item"><div class="ref-char">${c}</div><div class="ref-code">${m}</div></div>`
    ).join('');
}

document.addEventListener('DOMContentLoaded', renderRef);
