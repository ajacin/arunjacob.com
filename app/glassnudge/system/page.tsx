'use client';

import EncryptedMarkdownPage from '@/components/encrypted-markdown-page';
import { salt, iv, ciphertext } from './encrypted-content';

export default function GlassNudgeSystemPage() {
  return (
    <EncryptedMarkdownPage
      title="GlassNudge: System Design"
      cacheKey="glassnudge-system-plaintext"
      salt={salt}
      iv={iv}
      ciphertext={ciphertext}
      variant="wide"
    />
  );
}
