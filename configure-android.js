const fs = require('fs');
const path = require('path');

const manifestPath = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'AndroidManifest.xml');

if (!fs.existsSync(manifestPath)) {
  console.error('AndroidManifest.xml not found. Run "npx cap add android" first.');
  process.exit(1);
}

let xml = fs.readFileSync(manifestPath, 'utf8');

const permissions = [
  '<uses-permission android:name="android.permission.INTERNET" />',
  '<uses-permission android:name="android.permission.RECORD_AUDIO" />',
  '<uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />',
  '<uses-permission android:name="android.permission.READ_MEDIA_VIDEO" />',
  '<uses-permission android:name="android.permission.READ_MEDIA_IMAGES" />',
  '<uses-permission android:name="android.permission.READ_MEDIA_AUDIO" />',
  '<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="32" />',
  '<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="29" />'
];

for (const perm of permissions) {
  const nameMatch = perm.match(/android:name="([^"]+)"/);
  if (nameMatch && !xml.includes(nameMatch[1])) {
    xml = xml.replace('<application', `    ${perm}\n\n    <application`);
  }
}

// Enable hardware acceleration & largeHeap for smooth WebGL 3D and Canvas video rendering
if (!xml.includes('android:hardwareAccelerated')) {
  xml = xml.replace('<application', '<application\n        android:hardwareAccelerated="true"');
}
if (!xml.includes('android:largeHeap')) {
  xml = xml.replace('<application', '<application\n        android:largeHeap="true"');
}

fs.writeFileSync(manifestPath, xml, 'utf8');
console.log('Configured AndroidManifest.xml with media permissions, hardwareAccelerated & largeHeap.');
