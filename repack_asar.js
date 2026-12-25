process.noAsar = true;
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');

const args = process.argv.slice(2);
const mode = args.includes('--status')
    ? 'status'
    : args.includes('--guard')
        ? 'guard'
        : args.includes('--uninstall')
            ? 'uninstall'
            : 'install';

function getArgValue(flag) {
    const idx = args.indexOf(flag);
    return (idx !== -1 && args[idx + 1]) ? args[idx + 1] : null;
}

const rootDir = __dirname;
const localAppData = process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local');
const resourcesDir = getArgValue('--resources') || path.join(localAppData, 'Programs', 'antigravity', 'resources');
const asarBakPath = path.join(resourcesDir, 'app.asar.bak');
const liveAsarPath = path.join(resourcesDir, 'app.asar');
const tempAsarPath = path.join(resourcesDir, 'app.asar.kurotmp');
const cleanBundlePath = getArgValue('--bundle') || path.join(rootDir, 'clean_bundle.js');

const SIGNATURE = 'ANTIGRAVITY CUSTOM THEME ENGINE';

function readAsarHeader(asarPath) {
    const fd = fs.openSync(asarPath, 'r');
    try {
        const b16 = Buffer.alloc(16);
        fs.readSync(fd, b16, 0, 16, 0);
        const baseOffset = 8 + b16.readUInt32LE(4);
        const jLen = b16.readUInt32LE(12);
        const jBuf = Buffer.alloc(jLen);
        fs.readSync(fd, jBuf, 0, jLen, 16);
        const header = JSON.parse(jBuf.toString('utf8'));
        return { baseOffset, header };
    } finally {
        fs.closeSync(fd);
    }
}

function readAsarFileUtf8(asarPath, fileEntry, baseOffset) {
    const fd = fs.openSync(asarPath, 'r');
    try {
        const buf = Buffer.alloc(fileEntry.size);
        fs.readSync(fd, buf, 0, fileEntry.size, baseOffset + parseInt(fileEntry.offset, 10));
        return buf.toString('utf8');
    } finally {
        fs.closeSync(fd);
    }
}

function inspectAsar(asarPath) {
    if (!fs.existsSync(asarPath)) {
        return { exists: false, patched: false, version: null };
    }
    try {
        const { baseOffset, header } = readAsarHeader(asarPath);
        const pEntry = header.files && header.files.dist && header.files.dist.files && header.files.dist.files['preload.js'];
        const preloadText = pEntry ? readAsarFileUtf8(asarPath, pEntry, baseOffset) : '';
        let version = null;
        if (header.files && header.files['package.json']) {
            try {
                const pkg = JSON.parse(readAsarFileUtf8(asarPath, header.files['package.json'], baseOffset));
                version = pkg.version || null;
            } catch (_) {}
        }
        return {
            exists: true,
            patched: preloadText.includes(SIGNATURE),
            version
        };
    } catch (e) {
        return { exists: true, patched: false, version: null, error: e.message };
    }
}

if (mode === 'status') {
    const live = inspectAsar(liveAsarPath);
    const bak = inspectAsar(asarBakPath);
    const out = {
        antigravityFound: live.exists,
        antigravityVersion: live.version,
        installed: live.patched,
        hasBackup: bak.exists && !bak.patched,
        bundleFound: fs.existsSync(cleanBundlePath),
        resourcesDir
    };
    console.log(JSON.stringify(out));
    process.exit(0);
}

if (mode === 'uninstall') {
    if (!fs.existsSync(liveAsarPath)) {
        console.error('Antigravity app.asar not found at:', liveAsarPath);
        process.exit(1);
    }
    if (!fs.existsSync(asarBakPath)) {
        const live = inspectAsar(liveAsarPath);
        if (!live.patched) {
            console.log('Antigravity is already in original clean state.');
            process.exit(0);
        }
        console.error('Backup app.asar.bak not found. Please reinstall Antigravity to restore.');
        process.exit(1);
    }
    fs.copyFileSync(asarBakPath, liveAsarPath);
    console.log('Restored original Antigravity app.asar from backup.');
    process.exit(0);
}

// Install or Guard mode
if (!fs.existsSync(liveAsarPath)) {
    console.error('Antigravity app.asar not found at:', liveAsarPath);
    process.exit(1);
}
if (!fs.existsSync(cleanBundlePath)) {
    console.error('KuroLab clean_bundle.js not found at:', cleanBundlePath);
    process.exit(1);
}

const liveInfo = inspectAsar(liveAsarPath);
if (mode === 'guard' && liveInfo.patched) {
    console.log('KuroLab guard: already active (no update detected).');
    process.exit(0);
}

// If backup is missing OR live app.asar is clean (fresh Antigravity update), refresh app.asar.bak
if (!fs.existsSync(asarBakPath) || !liveInfo.patched) {
    console.log('Detected clean/updated app.asar -> Backing up to app.asar.bak...');
    fs.copyFileSync(liveAsarPath, asarBakPath);
}

const fd = fs.openSync(asarBakPath, 'r');
try {
    const buf16 = Buffer.alloc(16);
    fs.readSync(fd, buf16, 0, 16, 0);
    const baseOffset = 8 + buf16.readUInt32LE(4);
    const jsonLen = buf16.readUInt32LE(12);
    const jsonBuf = Buffer.alloc(jsonLen);
    fs.readSync(fd, jsonBuf, 0, jsonLen, 16);
    const header = JSON.parse(jsonBuf.toString('utf8'));

    const origPreloadEntry = header.files.dist.files['preload.js'];
    const origPreloadBuf = Buffer.alloc(origPreloadEntry.size);
    fs.readSync(fd, origPreloadBuf, 0, origPreloadEntry.size, baseOffset + parseInt(origPreloadEntry.offset, 10));

    const cleanBundle = fs.readFileSync(cleanBundlePath, 'utf8');
    const newPreloadBuf = Buffer.from(origPreloadBuf.toString('utf8') + '\n\n' + cleanBundle, 'utf8');

    const fileEntries = [];
    function walk(node, currentPath) {
        if (node.files) {
            for (const name of Object.keys(node.files)) {
                walk(node.files[name], currentPath ? currentPath + '/' + name : name);
            }
        } else if (!node.unpacked) {
            fileEntries.push({
                path: currentPath,
                node: node,
                origOffset: parseInt(node.offset, 10),
                origSize: node.size
            });
        }
    }
    walk(header, '');
    fileEntries.sort((a, b) => a.origOffset - b.origOffset);

    origPreloadEntry.size = newPreloadBuf.length;
    if (origPreloadEntry.integrity) {
        const blockSize = origPreloadEntry.integrity.blockSize || 4194304;
        const blocks = [];
        for (let i = 0; i < newPreloadBuf.length; i += blockSize) {
            blocks.push(crypto.createHash('sha256').update(newPreloadBuf.subarray(i, i + blockSize)).digest('hex'));
        }
        origPreloadEntry.integrity = {
            algorithm: 'SHA256',
            hash: crypto.createHash('sha256').update(newPreloadBuf).digest('hex'),
            blockSize: blockSize,
            blocks: blocks
        };
    }

    let curOffset = 0;
    for (const entry of fileEntries) {
        entry.node.offset = curOffset.toString();
        const size = (entry.path === 'dist/preload.js') ? newPreloadBuf.length : entry.origSize;
        curOffset += size;
    }

    const newJsonStr = JSON.stringify(header);
    const rawJsonBuf = Buffer.from(newJsonStr, 'utf8');
    const unpaddedLen = rawJsonBuf.length;
    const padding = (4 - (unpaddedLen % 4)) % 4;
    const paddedBuf = padding > 0 ? Buffer.concat([rawJsonBuf, Buffer.alloc(padding)]) : rawJsonBuf;

    const headerBuf = Buffer.alloc(16);
    headerBuf.writeUInt32LE(4, 0);
    headerBuf.writeUInt32LE(paddedBuf.length + 8, 4);
    headerBuf.writeUInt32LE(paddedBuf.length + 4, 8);
    headerBuf.writeUInt32LE(unpaddedLen, 12);

    // Write to temporary file first, then atomically replace app.asar so partial writes never corrupt Antigravity
    const outFd = fs.openSync(tempAsarPath, 'w');
    try {
        fs.writeSync(outFd, headerBuf);
        fs.writeSync(outFd, paddedBuf);
        for (const entry of fileEntries) {
            if (entry.path === 'dist/preload.js') {
                fs.writeSync(outFd, newPreloadBuf);
            } else {
                const fileBuf = Buffer.alloc(entry.origSize);
                fs.readSync(fd, fileBuf, 0, entry.origSize, baseOffset + entry.origOffset);
                fs.writeSync(outFd, fileBuf);
            }
        }
    } finally {
        fs.closeSync(outFd);
    }
} finally {
    fs.closeSync(fd);
}

// Verify integrity of newly built temp asar before swapping live
const verify = inspectAsar(tempAsarPath);
if (!verify.exists || !verify.patched || !verify.version) {
    try { fs.unlinkSync(tempAsarPath); } catch (_) {}
    console.error('Verification failed for patched app.asar:', verify);
    process.exit(1);
}

try {
    const asarBinding = process._linkedBinding('electron_common_asar');
    const archive = new asarBinding.Archive(tempAsarPath);
    archive.stat('dist/preload.js');
} catch (_) {}

fs.copyFileSync(tempAsarPath, liveAsarPath);
try { fs.unlinkSync(tempAsarPath); } catch (_) {}

console.log('Verified & deployed KuroLab to:', liveAsarPath, '(Antigravity v' + verify.version + ')');
