import fs from 'node:fs/promises';

async function saveLog(content) {
  const logUrl = './log.txt';
  try {
    await fs.appendFile(logUrl, content);
  } catch (err) {
    console.log(err);
  }
}
saveLog();
