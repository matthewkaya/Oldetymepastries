import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mediaManifest from '../data/media.json';

type ManifestAsset = {
  path: string;
  alt: string;
  usage: string[];
};

type ManifestGalleryAsset = {
  id: string;
  path: string;
  alt: string;
  usage: string[];
};

type PageHeadersMap = Record<string, string>;

const rootDir = path.resolve(fileURLToPath(new URL('../..', import.meta.url)));
const publicDir = path.join(rootDir, 'public');

const assets = mediaManifest.assets as Record<string, ManifestAsset>;
const gallery = mediaManifest.gallery as ManifestGalleryAsset[];
const pageHeaders = mediaManifest.pageHeaders as PageHeadersMap;

export type ResolvedMediaAsset = {
  id: string;
  path: string;
  alt: string;
  usage: string[];
  hasFile: boolean;
  webpPath: string | null;
  hasWebp: boolean;
};

const toAbsolutePublicPath = (mediaPath: string): string =>
  path.join(publicDir, mediaPath.replace(/^\//, ''));

const fileExists = (mediaPath: string): boolean => {
  try {
    return existsSync(toAbsolutePublicPath(mediaPath));
  } catch {
    return false;
  }
};

const getWebpCandidate = (mediaPath: string): string | null => {
  if (!/\.(png|jpe?g)$/i.test(mediaPath)) {
    return null;
  }

  return mediaPath.replace(/\.(png|jpe?g)$/i, '.webp');
};

const resolveAsset = (id: string, asset: ManifestAsset): ResolvedMediaAsset => {
  const webpCandidate = getWebpCandidate(asset.path);
  const hasWebp = webpCandidate ? fileExists(webpCandidate) : false;

  return {
    id,
    path: asset.path,
    alt: asset.alt,
    usage: asset.usage,
    hasFile: fileExists(asset.path),
    webpPath: hasWebp ? webpCandidate : null,
    hasWebp
  };
};

const resolveGalleryAsset = (asset: ManifestGalleryAsset): ResolvedMediaAsset => {
  const webpCandidate = getWebpCandidate(asset.path);
  const hasWebp = webpCandidate ? fileExists(webpCandidate) : false;

  return {
    id: asset.id,
    path: asset.path,
    alt: asset.alt,
    usage: asset.usage,
    hasFile: fileExists(asset.path),
    webpPath: hasWebp ? webpCandidate : null,
    hasWebp
  };
};

export const getMediaAsset = (id: string): ResolvedMediaAsset => {
  const asset = assets[id];

  if (!asset) {
    throw new Error(`Unknown media asset id: ${id}`);
  }

  return resolveAsset(id, asset);
};

export const getGalleryAssets = (): ResolvedMediaAsset[] =>
  gallery.map(resolveGalleryAsset);

export const getPageHeaderAssetId = (pageKey: string): string | null =>
  pageHeaders[pageKey] ?? null;

export const getMediaManifest = () => mediaManifest;
