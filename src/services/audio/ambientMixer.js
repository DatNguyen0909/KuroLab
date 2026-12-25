// ========================================================
// AUDIO AMBIENT MIXER: Zero-MP3 Rain, Fireplace, Ocean & Focus Noise
// ========================================================
function createAmbientMixer(engine) {
    const ambientNodes = {};

    // ---- Zero-MP3 Ambient Sound Mixer (Rain, Fireplace, Ocean, Velvet Noise) ----
    function buildPinkLoopBuffer(c, seconds) {
        const sr = c.sampleRate;
        const len = Math.floor(sr * seconds);
        const buf = c.createBuffer(2, len, sr);
        for (let ch = 0; ch < 2; ch++) {
            const out = buf.getChannelData(ch);
            let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
            for (let i = 0; i < len; i++) {
                const w = Math.random() * 2 - 1;
                b0 = 0.99886 * b0 + w * 0.0555179;
                b1 = 0.99332 * b1 + w * 0.0750759;
                b2 = 0.96900 * b2 + w * 0.1538520;
                b3 = 0.86650 * b3 + w * 0.3104856;
                b4 = 0.55000 * b4 + w * 0.5329522;
                b5 = -0.7616 * b5 - w * 0.0168980;
                out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.055;
                b6 = w * 0.115926;
            }
        }
        return buf;
    }

    let pinkLoopBuf = null;

    function startAmbientChannel(key) {
        if (ambientNodes[key]) return;
        const c = engine.ensureContext();
        if (!c || !engine.masterGain) return;
        if (!pinkLoopBuf) pinkLoopBuf = buildPinkLoopBuffer(c, 4.0);

        const src = c.createBufferSource();
        src.buffer = pinkLoopBuf;
        src.loop = true;

        const outGain = c.createGain();
        outGain.gain.setValueAtTime(0.0001, c.currentTime);
        outGain.connect(engine.masterGain);

        const cleanupExtras = [];

        if (key === 'rain') {
            const bp = c.createBiquadFilter();
            bp.type = 'bandpass';
            bp.frequency.value = 1100;
            bp.Q.value = 0.55;
            const hp = c.createBiquadFilter();
            hp.type = 'highpass';
            hp.frequency.value = 320;
            src.connect(hp);
            hp.connect(bp);
            bp.connect(outGain);
            outGain.gain.linearRampToValueAtTime(0.38, c.currentTime + 0.6);
        } else if (key === 'fire') {
            const lp = c.createBiquadFilter();
            lp.type = 'lowpass';
            lp.frequency.value = 175;
            src.connect(lp);
            lp.connect(outGain);
            outGain.gain.linearRampToValueAtTime(0.55, c.currentTime + 0.6);
            const crackleTimer = setInterval(() => {
                if (!engine.ctx || !ambientNodes.fire || !engine.getState().enabled) return;
                if (Math.random() > 0.58) return;
                try {
                    const now = engine.ctx.currentTime;
                    const osc = engine.ctx.createBufferSource();
                    osc.buffer = pinkLoopBuf;
                    const f = engine.ctx.createBiquadFilter();
                    f.type = 'bandpass';
                    f.frequency.value = 1600 + Math.random() * 2400;
                    f.Q.value = 3.2;
                    const g = engine.ctx.createGain();
                    const peak = 0.06 + Math.random() * 0.14;
                    g.gain.setValueAtTime(0.0001, now);
                    g.gain.exponentialRampToValueAtTime(peak, now + 0.004);
                    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.024);
                    osc.connect(f);
                    f.connect(g);
                    g.connect(outGain);
                    osc.start(now, Math.random() * 3.5, 0.03);
                } catch (e) {}
            }, 220);
            cleanupExtras.push(() => clearInterval(crackleTimer));
        } else if (key === 'ocean') {
            const lp = c.createBiquadFilter();
            lp.type = 'lowpass';
            lp.frequency.value = 520;
            lp.Q.value = 0.8;
            const lfo = c.createOscillator();
            lfo.type = 'sine';
            lfo.frequency.value = 0.11;
            const lfoDepth = c.createGain();
            lfoDepth.gain.value = 340;
            lfo.connect(lfoDepth);
            lfoDepth.connect(lp.frequency);
            lfo.start();
            src.connect(lp);
            lp.connect(outGain);
            outGain.gain.linearRampToValueAtTime(0.46, c.currentTime + 0.8);
            cleanupExtras.push(() => { try { lfo.stop(); lfo.disconnect(); } catch (e) {} });
        } else {
            // Soft velvet brown/pink focus noise
            const lp = c.createBiquadFilter();
            lp.type = 'lowpass';
            lp.frequency.value = 480;
            src.connect(lp);
            lp.connect(outGain);
            outGain.gain.linearRampToValueAtTime(0.32, c.currentTime + 0.6);
        }

        src.start();
        ambientNodes[key] = {
            stop() {
                cleanupExtras.forEach(fn => { try { fn(); } catch (e) {} });
                try {
                    const now = c.currentTime;
                    outGain.gain.cancelScheduledValues(now);
                    outGain.gain.setValueAtTime(outGain.gain.value, now);
                    outGain.gain.linearRampToValueAtTime(0.0001, now + 0.25);
                    setTimeout(() => {
                        try { src.stop(); src.disconnect(); outGain.disconnect(); } catch (e) {}
                    }, 300);
                } catch (e) {}
            }
        };
    }

    function stopAmbientChannel(key) {
        if (!ambientNodes[key]) return;
        try { ambientNodes[key].stop(); } catch (e) {}
        delete ambientNodes[key];
    }

    function syncAmbientMixer() {
        const mix = engine.getState().ambientMix || {};
        ['rain', 'fire', 'ocean', 'noise'].forEach(key => {
            if (engine.getState().enabled && mix[key]) {
                startAmbientChannel(key);
            } else {
                stopAmbientChannel(key);
            }
        });
    }


    return {
        syncAmbientMixer,
        startAmbientChannel,
        stopAmbientChannel
    };
}
