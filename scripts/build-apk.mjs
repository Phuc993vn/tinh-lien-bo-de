// Dựng APK Android: dựng web → đồng bộ Capacitor → gradle → chép APK vào thư mục release/.
// Chạy: npm run apk            (bản release)
//      npm run apk -- --debug  (bản debug)
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, delimiter } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const android = join(root, 'android');
const debug = process.argv.includes('--debug');
const win = process.platform === 'win32';

const run = (cmd, args, cwd) => {
  console.log(`\n> ${cmd} ${args.join(' ')}`);
  const r = spawnSync(cmd, args, { cwd, stdio: 'inherit', shell: win });
  if (r.status !== 0) {
    console.error(`Lỗi: lệnh trên trả về mã ${r.status}`);
    process.exit(r.status ?? 1);
  }
};

// Capacitor 9 (Android) cần JDK 21 trở lên. Ưu tiên JAVA_HOME nếu đạt, sau đó tìm các JDK thường gặp.
function javaMajor(home) {
  const exe = join(home, 'bin', win ? 'java.exe' : 'java');
  if (!existsSync(exe)) return 0;
  const out = spawnSync(exe, ['-version'], { encoding: 'utf8' });
  const m = /version "(\d+)/.exec((out.stderr || '') + (out.stdout || ''));
  return m ? Number(m[1]) : 0;
}

function findJavaHome() {
  const candidates = [
    process.env.JAVA_HOME,
    'C:/Program Files/Android/Android Studio/jbr',
    'F:/tools/android-sdk/jdk-21',
    'C:/Program Files/Eclipse Adoptium/jdk-21',
    'C:/Program Files/Java/jdk-21',
    '/usr/lib/jvm/java-21-openjdk-amd64',
  ].filter(Boolean);
  return candidates.find((p) => javaMajor(p) >= 21);
}

const javaHome = findJavaHome();
if (!javaHome) {
  console.error('Không tìm thấy JDK 21 trở lên. Hãy cài JDK 21 (hoặc Android Studio) và đặt biến JAVA_HOME.');
  process.exit(1);
}
const env = { ...process.env };
// Trên Windows, gradlew.bat cần JAVA_HOME viết bằng dấu gạch chéo ngược
env.JAVA_HOME = win ? javaHome.replace(/\//g, '\\') : javaHome;
env.PATH = `${join(javaHome, 'bin')}${delimiter}${env.PATH}`;
if (!env.ANDROID_HOME && !env.ANDROID_SDK_ROOT) {
  console.warn('Chưa có ANDROID_HOME – hãy cài Android SDK và đặt biến môi trường ANDROID_HOME.');
}

const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));

run(win ? 'npm.cmd' : 'npm', ['run', 'build'], root);
run(win ? 'npx.cmd' : 'npx', ['cap', 'sync', 'android'], root);

const task = debug ? 'assembleDebug' : 'assembleRelease';
const gradle = join(android, win ? 'gradlew.bat' : 'gradlew');
console.log(`\n> ${gradle} ${task} (JAVA_HOME=${javaHome})`);
const r = spawnSync(win ? `"${gradle}"` : gradle, [task, '--console=plain'], { cwd: android, stdio: 'inherit', env, shell: win });
if (r.status !== 0) {
  console.error(`Gradle thất bại (mã ${r.status}).`);
  process.exit(r.status ?? 1);
}

const src = join(android, 'app', 'build', 'outputs', 'apk', debug ? 'debug' : 'release', debug ? 'app-debug.apk' : 'app-release.apk');
if (existsSync(src)) {
  mkdirSync(join(root, 'release'), { recursive: true });
  const dest = join(root, 'release', `Tinh-Lien-Bo-De-v${pkg.version}${debug ? '-debug' : ''}.apk`);
  copyFileSync(src, dest);
  console.log(`\n✅ APK: ${dest}`);
} else {
  console.warn(`Không thấy file ${src}`);
}
