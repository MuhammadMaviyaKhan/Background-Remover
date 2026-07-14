const API_BASE = '/api';

export async function removeBackground(file, onProgress) {
  const formData = new FormData();
  formData.append('file', file);

  const xhr = new XMLHttpRequest();

  return new Promise((resolve, reject) => {
    xhr.upload.addEventListener('progress', (e) => {
      if (e.lengthComputable && onProgress) {
        onProgress(Math.round((e.loaded / e.total) * 50));
      }
    });

    xhr.addEventListener('readystatechange', () => {
      if (xhr.readyState === XMLHttpRequest.DONE) {
        if (xhr.status >= 200 && xhr.status < 300) {
          onProgress?.(100);
          const blob = xhr.response;
          const filename =
            xhr.getResponseHeader('X-Filename') || 'removed-bg.png';
          resolve({ blob, filename });
        } else {
          try {
            const err = JSON.parse(xhr.responseText);
            reject(new Error(err.detail || 'Background removal failed'));
          } catch {
            reject(new Error('Background removal failed'));
          }
        }
      }
    });

    xhr.addEventListener('error', () => reject(new Error('Network error')));

    xhr.open('POST', `${API_BASE}/remove-bg`);
    xhr.responseType = 'blob';
    xhr.send(formData);
  });
}

export async function removeBackgroundWithBg(file, bgType, bgColor, onProgress) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('bg_type', bgType);
  if (bgColor) formData.append('bg_color', bgColor);

  const xhr = new XMLHttpRequest();

  return new Promise((resolve, reject) => {
    xhr.upload.addEventListener('progress', (e) => {
      if (e.lengthComputable && onProgress) {
        onProgress(Math.round((e.loaded / e.total) * 50));
      }
    });

    xhr.addEventListener('readystatechange', () => {
      if (xhr.readyState === XMLHttpRequest.DONE) {
        if (xhr.status >= 200 && xhr.status < 300) {
          onProgress?.(100);
          const blob = xhr.response;
          const filename =
            xhr.getResponseHeader('X-Filename') || 'removed-bg.png';
          resolve({ blob, filename });
        } else {
          try {
            const err = JSON.parse(xhr.responseText);
            reject(new Error(err.detail || 'Background removal failed'));
          } catch {
            reject(new Error('Background removal failed'));
          }
        }
      }
    });

    xhr.addEventListener('error', () => reject(new Error('Network error')));

    xhr.open('POST', `${API_BASE}/remove-bg-with-bg`);
    xhr.responseType = 'blob';
    xhr.send(formData);
  });
}

export async function uploadBackground(file) {
  const formData = new FormData();
  formData.append('file', file);

  const res = await fetch(`${API_BASE}/upload-bg`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || 'Upload failed');
  }

  return res.json();
}

export async function resizeImage(file, width, height) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('width', String(width));
  formData.append('height', String(height));

  const res = await fetch(`${API_BASE}/resize`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || 'Resize failed');
  }

  return res.blob();
}

export async function cropImage(file, left, top, right, bottom) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('left', String(left));
  formData.append('top', String(top));
  formData.append('right', String(right));
  formData.append('bottom', String(bottom));

  const res = await fetch(`${API_BASE}/crop`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || 'Crop failed');
  }

  return res.blob();
}
