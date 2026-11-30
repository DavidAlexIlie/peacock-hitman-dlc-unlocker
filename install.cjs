// Applies the documented v8.11.0 mod to an exact official Peacock bundle.
// Modified 2026-11-30; see README.md and LICENSE.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const vm = require('node:vm');
const patch = require('./patch.json');
const digest = data => crypto.createHash('sha256').update(data).digest('hex');

function patchedBundle(original) {
    const hash = digest(original);
    if (hash !== patch.sourceSha256) throw Error(`Unsupported chunk0.js (SHA-256 ${hash}). Expected an unmodified Peacock v${patch.sourceVersion} Windows bundle.`);
    const pieces = [];
    let cursor = 0;
    for (const edit of patch.edits) {
        const old = Buffer.from(edit.old, 'utf8');
        const replacement = Buffer.from(edit.new, 'utf8');
        if (edit.offset < cursor || !original.subarray(edit.offset, edit.offset + old.length).equals(old)) {
            throw Error(`Patch verification failed: ${edit.label}`);
        }
        pieces.push(original.subarray(cursor, edit.offset), replacement);
        cursor = edit.offset + old.length;
    }
    pieces.push(original.subarray(cursor));
    const output = Buffer.concat(pieces);
    if (digest(output) !== patch.outputSha256) throw Error('Output hash verification failed. Nothing was changed.');
    new vm.Script(output.toString('utf8'), {filename: 'chunk0.js'});
    return output;
}

function install(dir) {
    const target = path.join(dir, 'chunk0.js');
    const backup = path.join(dir, 'chunk0.js.v8.11.0-original');
    const input = fs.readFileSync(target);
    if (digest(input) === patch.outputSha256) {
        console.log('The mod is already installed. No files changed.');
        return;
    }
    const output = patchedBundle(input);
    if (fs.existsSync(backup) && digest(fs.readFileSync(backup)) !== patch.sourceSha256) {
        throw Error('The existing backup is different; rename it before installing.');
    }
    if (!fs.existsSync(backup)) fs.copyFileSync(target, backup, fs.constants.COPYFILE_EXCL);
    const temp = path.join(dir, 'chunk0.js.mod-install.tmp');
    fs.writeFileSync(temp, output, {flag: 'wx'});
    try { fs.renameSync(temp, target); }
    catch (err) { fs.unlinkSync(temp); throw err; }
    console.log(`Installed successfully: ${target}`);
    console.log(`Original backup: ${backup}`);
    console.log('In options.ini, set updateChecking=false to match the tested setup.');
}

if (require.main === module) {
    if (process.argv.length !== 3) {
        console.error('Usage: node install.cjs <Peacock-v8.11.0-folder>');
        process.exitCode = 1;
    } else {
        try { install(path.resolve(process.argv[2])); }
        catch (err) { console.error(`Installation failed: ${err.message}`); process.exitCode = 1; }
    }
}
module.exports = {patchedBundle, install};
