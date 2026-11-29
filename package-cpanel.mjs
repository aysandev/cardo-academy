import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
if (!existsSync('out/index.html') || !existsSync('out/faraji/index.html') || !existsSync('out/admin/index.html')) throw Error('Build output missing. Run npm run build first.');
rmSync('release-cpanel',{recursive:true,force:true});
mkdirSync('release-cpanel');
cpSync('out','release-cpanel',{recursive:true});
cpSync('hosting','release-cpanel',{recursive:true});
console.log('Upload the CONTENTS of release-cpanel to a separate domain document root.');
