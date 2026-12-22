import { randomUUID } from "node:crypto";
import { createWriteStream } from "node:fs";
import { mkdir, open, rename, rm } from "node:fs/promises";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";

const feedUrl = process.env.HAIER_FEED_URL || "https://haierproff.ru/feeds/cond/?type=partners";
const outputDirectory = new URL("../data/catalog/generated/", import.meta.url);
const outputFile = new URL("haier-feed.xml", outputDirectory);
const tempFile = new URL(`haier-feed-${randomUUID()}.tmp`, outputDirectory);

async function checkRssFile(file: URL) {
  const handle = await open(file, "r");
  try {
    const { size } = await handle.stat();
    const sampleSize = Math.min(size, 4096);
    const header = Buffer.alloc(sampleSize);
    const footer = Buffer.alloc(sampleSize);
    await handle.read(header, 0, sampleSize, 0);
    await handle.read(footer, 0, sampleSize, size - sampleSize);

    const startsWithRss = /^\s*(?:<\?xml[^?]*\?>\s*)?<rss(?=\s|>)/.test(header.toString("utf8"));
    const endsWithRss = /<\/rss>\s*$/.test(footer.toString("utf8"));
    if (!startsWithRss || !endsWithRss) {
      throw new Error("Ответ Haier не похож на полный XML-фид RSS");
    }
  } finally {
    await handle.close();
  }
}

try {
  const response = await fetch(feedUrl, { signal: AbortSignal.timeout(120_000) });
  if (response.status !== 200 || !response.body) {
    throw new Error(`Не удалось скачать фид Haier: HTTP ${response.status}`);
  }

  await mkdir(outputDirectory, { recursive: true });
  await pipeline(response.body, createWriteStream(tempFile, { flags: "wx" }));
  await checkRssFile(tempFile);
  await rename(tempFile, outputFile);
  console.log(`Фид Haier сохранён: ${fileURLToPath(outputFile)}`);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  await rm(tempFile, { force: true });
}
