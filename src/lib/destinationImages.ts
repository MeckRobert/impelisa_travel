import { randomBytes } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

const MAX_BYTES = 5 * 1024 * 1024;

const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export async function saveDestinationImage(file: File) {
  const extension = EXTENSIONS[file.type];
  if (!extension) {
    throw new Error("Choose a JPG, PNG, WEBP, or GIF image.");
  }
  if (file.size <= 0) {
    throw new Error("The selected image is empty.");
  }
  if (file.size > MAX_BYTES) {
    throw new Error("Image must be 5MB or smaller.");
  }

  const filename = `${Date.now()}-${randomBytes(6).toString("hex")}.${extension}`;
  const directory = path.join(process.cwd(), "public", "uploads", "destinations");
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, filename), Buffer.from(await file.arrayBuffer()));
  return `/uploads/destinations/${filename}`;
}
