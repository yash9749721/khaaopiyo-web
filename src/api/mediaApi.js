import { env, isCloudinaryConfigured } from '../config/env';
import { validateMediaFile } from '../utils/validation';
import { AppError } from './errors';

/**
 * Upload an image or short video directly to Cloudinary via unsigned preset.
 * @param {File} file
 * @param {(percent: number) => void} [onProgress]
 * @returns {Promise<{ type: 'image' | 'video', url: string }>}
 */
export async function uploadMediaFile(file, onProgress) {
  if (!isCloudinaryConfigured) {
    throw new AppError(
      'Cloudinary is not configured. Set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET in .env.local or Vercel.',
      { code: 'CLOUDINARY_NOT_CONFIGURED', source: 'config' }
    );
  }

  const validationError = validateMediaFile(file);
  if (validationError) {
    throw new AppError(validationError, {
      code: 'INVALID_MEDIA_FILE',
      source: 'cloudinary',
    });
  }

  const endpoint = `https://api.cloudinary.com/v1_1/${env.cloudinary.cloudName}/auto/upload`;
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', env.cloudinary.uploadPreset);

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', endpoint);

    if (typeof onProgress === 'function') {
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          onProgress(Math.round((event.loaded / event.total) * 100));
        }
      };
    }

    xhr.onload = () => {
      try {
        const data = JSON.parse(xhr.responseText || '{}');
        if (xhr.status >= 200 && xhr.status < 300 && data.secure_url) {
          const isVideo =
            data.resource_type === 'video' || file.type.startsWith('video/');
          resolve({
            type: isVideo ? 'video' : 'image',
            url: data.secure_url,
          });
          return;
        }
        reject(
          new AppError(
            data.error?.message || `Upload failed with status ${xhr.status}.`,
            { code: `CLOUDINARY_HTTP_${xhr.status}`, source: 'cloudinary' }
          )
        );
      } catch (cause) {
        reject(
          new AppError('Unexpected response received from Cloudinary.', {
            code: 'CLOUDINARY_BAD_RESPONSE',
            source: 'cloudinary',
            cause,
          })
        );
      }
    };

    xhr.onerror = () => {
      reject(
        new AppError('Network error while uploading media to Cloudinary.', {
          code: 'CLOUDINARY_NETWORK_ERROR',
          source: 'network',
        })
      );
    };

    xhr.send(formData);
  });
}
