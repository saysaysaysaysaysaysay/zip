const MAX_PHOTOS = 10;

export function getPhotoFingerprint(file: File): string {
  return `${file.name}:${file.size}:${file.lastModified}`;
}

export async function hashPhoto(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const digest = await crypto.subtle.digest("SHA-256", buffer);

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function hasUniquePhotoContent(files: File[]): Promise<boolean> {
  const hashes = await Promise.all(files.map(hashPhoto));

  return new Set(hashes).size === hashes.length;
}

type AppendUniquePhotosResult = {
  photos: File[];
  duplicatesCount: number;
};

export async function appendUniquePhotos(
  existing: File[],
  incoming: File[],
  maxPhotos = MAX_PHOTOS,
  getHash: (file: File) => Promise<string> = hashPhoto,
): Promise<AppendUniquePhotosResult> {
  const knownHashes = new Set(await Promise.all(existing.map(getHash)));
  const uniqueIncoming: File[] = [];
  let duplicatesCount = 0;

  for (const file of incoming) {
    const hash = await getHash(file);

    if (knownHashes.has(hash)) {
      duplicatesCount += 1;
      continue;
    }

    knownHashes.add(hash);
    uniqueIncoming.push(file);
  }

  return {
    photos: [...existing, ...uniqueIncoming].slice(0, maxPhotos),
    duplicatesCount,
  };
}

function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };

    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Не удалось загрузить изображение"));
    };

    image.src = url;
  });
}

export async function rotatePhoto(file: File, degrees: number): Promise<File> {
  const normalizedDegrees = ((degrees % 360) + 360) % 360;

  if (normalizedDegrees === 0) {
    return file;
  }

  const image = await loadImageFromFile(file);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Canvas не поддерживается");
  }

  const swapDimensions =
    normalizedDegrees === 90 || normalizedDegrees === 270;

  canvas.width = swapDimensions ? image.height : image.width;
  canvas.height = swapDimensions ? image.width : image.height;

  context.translate(canvas.width / 2, canvas.height / 2);
  context.rotate((normalizedDegrees * Math.PI) / 180);
  context.drawImage(image, -image.width / 2, -image.height / 2);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (nextBlob) => {
        if (!nextBlob) {
          reject(new Error("Не удалось повернуть изображение"));
          return;
        }

        resolve(nextBlob);
      },
      file.type || "image/jpeg",
      file.type === "image/jpeg" ? 0.92 : undefined,
    );
  });

  return new File([blob], file.name, {
    type: file.type,
    lastModified: Date.now(),
  });
}

export async function applyPhotoRotations(
  files: File[],
  rotations: number[],
): Promise<File[]> {
  return Promise.all(
    files.map((file, index) => rotatePhoto(file, rotations[index] ?? 0)),
  );
}

export { MAX_PHOTOS };
