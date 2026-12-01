'use client';

import EncryptedMarkdownPage from '@/components/encrypted-markdown-page';
import { salt, iv, ciphertext } from './encrypted-content';

export default function LearnPage() {
  return (
    <EncryptedMarkdownPage
      title="Front-End Interview Guide"
      cacheKey="learn-plaintext"
      salt={salt}
      iv={iv}
      ciphertext={ciphertext}
    />
  );
}
