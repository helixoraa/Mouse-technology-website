/**
 * One-off content corrections for data that already lives in the database (the seed only creates missing rows,
 * so editing seed files never changes an existing site). Safe to run more than once.
 *
 *   npm run content:fix -w server [-- --step=<step>]            dry run against DATABASE_URL (prints what would change)
 *   npm run content:fix -w server -- [--step=<step>] --apply    write the changes
 *   npm run prod:content-fix [-- --step=<step>] [--apply]       same, against production (.env.production.local)
 * Each step is separate; without --step the "names" step runs.
 *
 * Spelling (Round 6): the business is "Hossain and Moallema"; its domain is always lower case, hossainandmoallema.com
 * (also as the card title). Every step below writes those forms. Steps only replace old or placeholder values, so
 * they never undo an edit made in the admin.
 *
 * --step=names (Round 1)
 *  - old business-name spelling (any spacing/case variant) -> "hossainandmoallema.com" for the domain form,
 *    "Hossain and Moallema" for the bare name, in every page section and service; the business card's link ->
 *    https://hossainandmoallema.com/
 *  - blog posts: clear the old hard-coded "dateLabel" (e.g. "18/24/2026"). The site no longer reads it and always
 *    shows the real publishedAt as "18 Nov 2026", so this is housekeeping only.
 * --step=image
 *  - points every reference to the business card image seed/project-hussain.webp (local /uploads path or its Vercel
 *    Blob URL) at seed/project-hossain-moallema.webp. With STORAGE_DRIVER=blob the new file is uploaded from
 *    server/seed-media first (once); locally it is copied into UPLOAD_DIR/seed. The old file is left in place.
 * --step=seed-ids
 *  - re-keys the seed's services and posts to their fixed ids (prisma/seed-ids.ts), so a later seed run matches them by
 *    id and can never duplicate a row whose slug was renamed. The seed does this itself too; this step just does it now.
 * --step=r3-contact (Round 3)
 *  - site settings: email -> info@maouaj.com; footer.offices -> the two MAOUAJ Technology offices (Grupo
 *    Maouaj S.A., Guatemala; Maouaj Technology Corporation, USA: name, address, phone); phone/address (legacy single
 *    fields) -> the Guatemala office. Only empty or "[Business …]"/"[Address …]" placeholder values are replaced, so
 *    details entered in the admin are kept (a difference is listed). Other footer keys are kept.
 * --step=r3-card (Round 3)
 *  - hossainandmoallema.com card (found by fixed id, current or pre-Round-1 slug): new description, image
 *    seed/project-hossain-moallema-warehouse.webp + extra.image2x (the -2x file), link https://hossainandmoallema.com/.
 *    Each field is replaced only while it still holds an old value (old description or "[…]" placeholder, no image or
 *    the pre-Round-3 image, a link not on hossainandmoallema.com), so a description, photo or link set in the admin
 *    is kept. Images are uploaded to Blob (STORAGE_DRIVER=blob) or copied into UPLOAD_DIR/seed, only when needed and
 *    only with --apply. The status label ("Existing business") is kept. Old image files are left in place.
 * --step=r3-wording (Round 3)
 *  - page sections: Hossain and Moallema is a wholesale spice and agricultural export business, not "online retail"
 *    or an "e-commerce business" (exact phrase replacements below). The planned "E-commerce Platform" product and the
 *    card summary (--step=r3-card) are not touched, nor is the Our Team page (out of scope for Round 3, reported only).
 *    Any other remaining match is listed, not changed.
 * --step=r5-wording (Round 5; run after the steps above)
 *  - Our Team page: the r3-wording replacements (Hossain and Moallema is a wholesale export business), "Meet  people"
 *    -> "Meet the people".
 *  - Home: E-commerce portfolio text ("A  service" -> "A future service"); the inquiry form no longer lists the Textile
 *    business or hossainandmoallema.com as topics (other businesses appear only on their own cards).
 *  - Home and Contact forms: phone placeholder "+92 …" -> "Your phone number"; Contact label spacing and the
 *    organisation placeholder (was an email address).
 *  - Products: payment animation alt text without cities or currencies (the animation itself was changed in code).
 *  - E-commerce Platform card: "separate from our existing retail business" -> "separate from our existing businesses".
 *  - Status labels set to the content brief wherever a product or business title has one (none differ today).
 *    Only exact old values are replaced. FAQs, site settings, team members and blog posts are checked against the
 *    brief and listed only; the legal pages are skipped.
 * --step=r5-seo (Round 5)
 *  - SEO titles over 60 characters (home page, site default) -> "MAOUAJ Technology | For the way people move, pay and
 *    trade" (the seed's home title). Other pages' titles and descriptions are only checked.
 * --step=r6 (Round 6; the same edits as the Round 6 admin change list, for use if they can't be made in the admin)
 *  - capitalised domain "HossainandMoallema.com" -> "hossainandmoallema.com" (titles), or "Hossain and Moallema" in
 *    prose ("textiles and …, a wholesale …"); "the MAOUAJ website" -> "the MAOUAJ Technology website".
 *  - Privacy Policy and Terms of Use: the client-approved text (effective 16 November 2026, seed-data/privacy.ts and
 *    terms.ts) replaces the policy section while it still holds draft "[…]" editor notes.
 *  - "[…]" placeholder sentences removed from service summaries (the rest is kept).
 *  - team members that are still placeholders ("Full name", "Role / title") are hidden (never deleted).
 *  - blog post author "MAOUAJ Team" -> "MAOUAJ Technology Team".
 * --step=r6b (run after r6)
 *  - Privacy Policy / Terms of Use still holding the Round 6 approved text -> the updated text (docs/legal: US
 *    spelling, both companies named, optional phone/organization fields). Draft pages get it from r6 directly.
 *  - US spelling: "travelling" -> "traveling" (Home, About, Our Team), Home form "Organisation" -> "Organization".
 *  - Products bus animation alt text without "$"; the two payment posts that carry the bus-fare summary get a
 *    payment summary (seed-data/collections.ts).
 * --step=r7-email (run last)
 *  - MAOUAJ email info@maouajtechnology.com -> info@maouaj.com wherever it is stored (site settings, page sections
 *    including the legal pages, services, posts, FAQs). Only that exact address is replaced (any capitalisation).
 * --step=r8-team
 *  - adds the real team members (seed-data/collections.ts teamMembers: Uzair Bin Abdul Hameed, then Ahmed) with their
 *    photos (1x + 2x WebP, uploaded to Blob or copied into UPLOAD_DIR/seed like --step=image), visible, in that order.
 *    A member whose fixed id or exact name is already in the database is left as it is (a difference is listed).
 *    The hidden placeholder members are not touched.
 * --step=r9-founder-photo
 *  - superseded by --step=r10-leadership (its cropped founder photo was replaced by the whole photo); does nothing.
 * --step=r10-leadership
 *  - Our Team page, "Our leadership": the stock photo or an earlier founder crop (seed/team-vision-card.webp,
 *    seed/team-founder-1x.webp, seed/team-founder-v2-1x.webp; local /uploads path or Blob URL) -> the whole founder
 *    photo seed/founder-full.webp + founder-full@2x.webp (uploaded to Blob or copied into UPLOAD_DIR/seed), shown
 *    uncropped (imageWidth/imageHeight), with the name "Saleh Ahmed" and title "Founder and CEO" below it and the alt
 *    text "Portrait of Saleh Ahmed, Founder and CEO". An image set in the admin is kept (listed).
 *  - removes "Names, roles and brief professional biographies will be added here." wherever it appears (a header
 *    description that is only that sentence is removed). Nothing else changes; old files are left in place.
 * --step=redesign (December 2026 redesign; run after the steps above)
 *  - every page section whose text changed for the redesign (seed-data/*.ts) is replaced by the new seed content,
 *    but only when it is still exactly the previous seed content (SHA-256 below). A section edited in the admin is
 *    kept and listed; the new pages show the design text for any field it lacks.
 *  - SiteSettings.nav and footer.columns: the old labels (Our Vision / About Us / Our Team / Blog & Updates; COMPANY /
 *    PRODUCTS / LEGAL) -> the design's (Our Focus / About / Team / Blog; Company / Products / Legal, "All products"),
 *    again only when unchanged since the seed. Offices, tagline and copyright are not touched.
 *  - Post seed-post-blog-company-news: category "Company News" -> "Company news" (only that exact value).
 *  - Card and post photos that showed another company's brand, app or foreign-language UI -> the cleaned "-v2" files
 *    (REDESIGN_IMAGES): a Service.image / Service.extra.image2x / Post.image changes only while it is still the old
 *    seed file (its /uploads/seed path or the Blob URL of that file), so a photo chosen in the admin is kept. The new
 *    file is uploaded to Blob (STORAGE_DRIVER=blob) or copied into UPLOAD_DIR/seed first, only with --apply. Old files
 *    are left in place.
 */
import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { Prisma } from '@prisma/client';
import { prisma } from '../src/db.js';
import { adoptSeedIds } from '../prisma/seed-ids.js';
import { BUSINESS_SUMMARY, OFFICES, posts, settings as seedSettings, teamMembers } from '../prisma/seed-data/collections.js';
import type { PageSeed } from '../prisma/seed-data/types.js';
import homeSeed from '../prisma/seed-data/home.js';
import privacySeed from '../prisma/seed-data/privacy.js';
import termsSeed from '../prisma/seed-data/terms.js';

const apply = process.argv.includes('--apply');
const step = process.argv.find((a) => a.startsWith('--step='))?.slice('--step='.length) ?? 'names';

// Old spellings, matched so they can be corrected (the spelling test allows them in this file only).
const OLD_NAME = /hussain\s*(?:and|&)?\s*muallima/gi;
const OLD_DOMAIN = /hussain\s*(?:and|&)?\s*muallima\.com/gi;
const HAS_OLD_NAME = /hussain\s*(?:and|&)?\s*muallima/i;
const DOMAIN = 'hossainandmoallema.com';
const NAME = 'Hossain and Moallema';
/** Domain form -> "hossainandmoallema.com"; a bare name -> "Hossain and Moallema" ("hossainandmoallema" in slugs). */
const fixName = (s: string) =>
  s.replace(OLD_DOMAIN, DOMAIN).replace(OLD_NAME, (m) => (m === m.toLowerCase() && !/\s/.test(m) ? 'hossainandmoallema' : NAME));
const BUSINESS_URL = 'https://hossainandmoallema.com/';

/** Applies `fn` to every string inside a JSON value; returns the new value and how many strings changed. */
function mapStrings(value: unknown, fn: (s: string) => string): { value: unknown; changed: number } {
  if (typeof value === 'string') {
    const next = fn(value);
    return { value: next, changed: next === value ? 0 : 1 };
  }
  if (Array.isArray(value)) {
    let changed = 0;
    const out = value.map((v) => {
      const r = mapStrings(v, fn);
      changed += r.changed;
      return r.value;
    });
    return { value: out, changed };
  }
  if (value && typeof value === 'object') {
    let changed = 0;
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      const r = mapStrings(v, fn);
      changed += r.changed;
      out[k] = r.value;
    }
    return { value: out, changed };
  }
  return { value, changed: 0 };
}

async function businessName() {
  let rows = 0;
  for (const s of await prisma.pageSection.findMany()) {
    const r = mapStrings(s.content, fixName);
    if (!r.changed) continue;
    rows++;
    console.log(`  PageSection ${s.page}/${s.key} (${s.id}): ${r.changed} text value(s)`);
    if (apply) await prisma.pageSection.update({ where: { id: s.id }, data: { content: r.value as Prisma.InputJsonValue } });
  }
  for (const s of await prisma.service.findMany()) {
    const isBusiness = HAS_OLD_NAME.test(`${s.slug} ${s.title}`) || /hossainandmoallema/i.test(s.slug);
    const data: Prisma.ServiceUpdateInput = {};
    for (const field of ['slug', 'title', 'summary', 'description', 'ctaLabel'] as const) {
      const v = s[field];
      if (typeof v === 'string' && fixName(v) !== v) data[field] = fixName(v);
    }
    const extra = mapStrings(s.extra, fixName);
    if (extra.changed) data.extra = extra.value as Prisma.InputJsonValue;
    if (isBusiness && s.ctaHref !== BUSINESS_URL) data.ctaHref = BUSINESS_URL;
    if (!Object.keys(data).length) continue;
    rows++;
    console.log(`  Service ${s.slug} (${s.id}): ${JSON.stringify(data)}`);
    if (apply) await prisma.service.update({ where: { id: s.id }, data });
  }
  return rows;
}

const NEW_IMAGE = 'project-hossain-moallema.webp';
/** The old image as a local path (/uploads/seed/…) or as its Blob URL (https://<store>.public.blob.vercel-storage.com/seed/…). */
const OLD_IMAGE_REF = /(?:https:\/\/[^\s"'()]+\/|\/uploads\/)seed\/project-hussain\.webp/g;
const seedMediaDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../seed-media');

/** URL a server/seed-media file is served from, uploading (Blob) or copying (local) it when --apply is set and it is missing. */
async function newImageUrl(name = NEW_IMAGE): Promise<string> {
  const seedMediaFile = path.join(seedMediaDir, name);
  if (!fs.existsSync(seedMediaFile)) throw new Error(`Missing ${seedMediaFile}`);
  const key = `seed/${name}`;
  if (process.env.STORAGE_DRIVER !== 'blob') {
    const dest = path.resolve(process.cwd(), process.env.UPLOAD_DIR ?? 'uploads', key);
    if (!fs.existsSync(dest)) {
      console.log(`  ${apply ? 'copied' : 'would copy'} ${name} -> ${dest}`);
      if (apply) {
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.copyFileSync(seedMediaFile, dest);
      }
    }
    return `/uploads/${key}`;
  }
  const token = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  if (!token) throw new Error('STORAGE_DRIVER=blob requires BLOB_READ_WRITE_TOKEN');
  const blob = await import('@vercel/blob');
  const known = await prisma.media.findFirst({ where: { filename: key, url: { startsWith: 'https://' } } });
  const url = known?.url ?? (await blob.list({ prefix: key, limit: 10, token })).blobs.find((b) => b.pathname === key)?.url;
  if (url) {
    console.log(`  ${key} is already in Blob: ${url}`);
    if (!known && apply)
      await prisma.media.create({ data: { url, filename: key, mimeType: 'image/webp', size: fs.statSync(seedMediaFile).size } });
    return url;
  }
  if (!apply) {
    console.log(`  would upload ${key} to Blob`);
    return `https://<store>.public.blob.vercel-storage.com/${key}`;
  }
  const put = await blob.put(key, fs.readFileSync(seedMediaFile), {
    access: 'public',
    addRandomSuffix: false,
    allowOverwrite: false,
    contentType: 'image/webp',
    token,
  });
  await prisma.media.create({ data: { url: put.url, filename: key, mimeType: 'image/webp', size: fs.statSync(seedMediaFile).size } });
  console.log(`  uploaded ${key}: ${put.url}`);
  return put.url;
}

async function renameImage() {
  const url = await newImageUrl();
  const fix = (s: string) => s.replace(OLD_IMAGE_REF, url);
  let rows = 0;
  for (const s of await prisma.pageSection.findMany()) {
    const r = mapStrings(s.content, fix);
    if (!r.changed) continue;
    rows++;
    console.log(`  PageSection ${s.page}/${s.key}: ${r.changed} reference(s)`);
    if (apply) await prisma.pageSection.update({ where: { id: s.id }, data: { content: r.value as Prisma.InputJsonValue } });
  }
  for (const s of await prisma.service.findMany()) {
    const data: Prisma.ServiceUpdateInput = {};
    if (s.image && fix(s.image) !== s.image) data.image = fix(s.image);
    const extra = mapStrings(s.extra, fix);
    if (extra.changed) data.extra = extra.value as Prisma.InputJsonValue;
    if (!Object.keys(data).length) continue;
    rows++;
    console.log(`  Service ${s.slug}: ${s.image} -> ${data.image ?? '(unchanged)'}${extra.changed ? ' (+extra)' : ''}`);
    if (apply) await prisma.service.update({ where: { id: s.id }, data });
  }
  for (const p of await prisma.post.findMany()) {
    const data: Prisma.PostUpdateInput = {};
    if (p.image && fix(p.image) !== p.image) data.image = fix(p.image);
    if (p.body && fix(p.body) !== p.body) data.body = fix(p.body);
    if (!Object.keys(data).length) continue;
    rows++;
    console.log(`  Post ${p.slug}: image reference(s)`);
    if (apply) await prisma.post.update({ where: { id: p.id }, data });
  }
  return rows;
}

async function dateLabels() {
  const posts = await prisma.post.findMany({ where: { dateLabel: { not: null } }, select: { id: true, slug: true, dateLabel: true } });
  for (const p of posts) console.log(`  Post ${p.slug}: dateLabel ${JSON.stringify(p.dateLabel)} -> null`);
  if (apply && posts.length) await prisma.post.updateMany({ where: { id: { in: posts.map((p) => p.id) } }, data: { dateLabel: null } });
  return posts.length;
}

// The -v2 files have the container's brand lettering blurred (redesign); the originals are no longer in seed-media.
const CARD_IMAGE = 'project-hossain-moallema-warehouse-v2.webp';
const CARD_IMAGE_2X = 'project-hossain-moallema-warehouse-2x-v2.webp';
/** Card images from before Round 3 (the only ones r3-card replaces). */
const OLD_CARD_IMAGE = /\/seed\/project-(?:hussain|hossain-moallema)\.(?:webp|png)$/;
/** Card descriptions from before Round 3 (the only ones r3-card replaces). */
const OLD_SUMMARY = /online\s+retail|e-?commerce\s+business|\[[^\]]*\]/i;

/** The hossainandmoallema.com business card, under its fixed seed id, current slug, or pre-Round-1 slug/title. */
async function findBusinessCard() {
  const all = await prisma.service.findMany();
  return (
    all.find((s) => s.id === 'seed-service-hossainandmoallema') ??
    all.find((s) => s.slug === 'hossainandmoallema-com' || s.slug === 'hussainandmuallima-com') ??
    all.find((s) => s.category === 'business' && (HAS_OLD_NAME.test(s.title) || /hossain\s*(?:and|&)?\s*moallema/i.test(s.title)))
  );
}

async function businessCard() {
  const card = await findBusinessCard();
  if (!card) {
    console.log('  hossainandmoallema.com card not found.');
    return 0;
  }
  const data: Prisma.ServiceUpdateInput = {};
  if (card.summary !== BUSINESS_SUMMARY) {
    if (OLD_SUMMARY.test(card.summary)) {
      console.log(`  Service ${card.slug}.summary: ${JSON.stringify(card.summary)} -> ${JSON.stringify(BUSINESS_SUMMARY)}`);
      data.summary = BUSINESS_SUMMARY;
    } else console.log(`  note: summary was edited (kept): ${JSON.stringify(card.summary)}`);
  }
  const extra = (card.extra && typeof card.extra === 'object' && !Array.isArray(card.extra) ? card.extra : {}) as Record<string, unknown>;
  if (!card.image || OLD_CARD_IMAGE.test(card.image)) {
    const url = await newImageUrl(CARD_IMAGE);
    const url2x = await newImageUrl(CARD_IMAGE_2X);
    console.log(`  Service ${card.slug}.image: ${JSON.stringify(card.image)} -> ${JSON.stringify(url)}`);
    data.image = url;
    if (extra.image2x !== url2x) {
      console.log(`  Service ${card.slug}.extra.image2x: ${JSON.stringify(extra.image2x ?? null)} -> ${JSON.stringify(url2x)}`);
      data.extra = { ...extra, image2x: url2x } as Prisma.InputJsonValue;
    }
  } else if (!card.image.includes(CARD_IMAGE)) console.log(`  note: image was set in the admin (kept): ${card.image}`);
  if (card.status !== 'Existing business') console.log(`  note: status label is ${JSON.stringify(card.status)} (left unchanged)`);
  if (!card.ctaHref?.startsWith(BUSINESS_URL)) {
    console.log(`  Service ${card.slug}.ctaHref: ${JSON.stringify(card.ctaHref)} -> ${JSON.stringify(BUSINESS_URL)}`);
    data.ctaHref = BUSINESS_URL;
  }
  if (HAS_OLD_NAME.test(`${card.slug} ${card.title}`))
    console.log(`  note: title/slug still use the old spelling (${card.title}); --step=names fixes them`);
  if (!Object.keys(data).length) return 0;
  if (apply) await prisma.service.update({ where: { id: card.id }, data });
  return 1;
}

const BUSINESS_NAME = String.raw`H(?:o|u)ssain\s*(?:and|&)?\s*M(?:oallema|uallima)\.com`;
const WORDING: [RegExp, string][] = [
  [
    new RegExp(String.raw`textiles and online retail, including ${BUSINESS_NAME}`, 'gi'),
    `textiles and ${NAME}, a wholesale spice and agricultural export business`,
  ],
  [/alongside business interests in textiles and online retail/gi, 'alongside business interests in textiles and wholesale spice export'],
  [
    /An existing e-commerce business and part of our online retail interests\./g,
    'An existing wholesale spice and agricultural export business.',
  ],
  [/Future e-commerce and an existing online retail business\./g, 'Future e-commerce and an existing wholesale spice export business.'],
  [/Our existing online retail business and what it offers customers\./g, 'Our existing wholesale spice and agricultural export business.'],
];
/** The Our Team page belongs to another round of changes; its matches are reported only. */
const OUT_OF_SCOPE_PAGES = ['team'];
const RETAIL_WORDING = /online\s+retail|e-?commerce\s+business|existing\s+e-?commerce/i;

async function businessWording() {
  const fix = (v: string) => WORDING.reduce((acc, [re, to]) => acc.replace(re, to), v);
  let rows = 0;
  for (const sec of await prisma.pageSection.findMany({ orderBy: [{ page: 'asc' }, { order: 'asc' }] })) {
    if (OUT_OF_SCOPE_PAGES.includes(sec.page)) {
      mapStrings(sec.content, (v) => {
        if (RETAIL_WORDING.test(v))
          console.log(`  note: skipped (team page is out of scope for Round 3) ${sec.page}/${sec.key}: ${JSON.stringify(v)}`);
        return v;
      });
      continue;
    }
    const changes: string[] = [];
    const r = mapStrings(sec.content, (v) => {
      const next = fix(v);
      if (next !== v) changes.push(`    ${JSON.stringify(v)}\n      -> ${JSON.stringify(next)}`);
      return next;
    });
    mapStrings(r.value, (v) => {
      if (RETAIL_WORDING.test(v)) console.log(`  note: left unchanged in PageSection ${sec.page}/${sec.key}: ${JSON.stringify(v)}`);
      return v;
    });
    if (!r.changed) continue;
    rows++;
    console.log(`  PageSection ${sec.page}/${sec.key}${sec.visible ? '' : ' (hidden)'}:\n${changes.join('\n')}`);
    if (apply) await prisma.pageSection.update({ where: { id: sec.id }, data: { content: r.value as Prisma.InputJsonValue } });
  }
  return rows;
}

/** Like mapStrings, but `fn` also gets the dotted path of each string ("form.fields.phone.placeholder"). */
function mapStringsAt(value: unknown, fn: (s: string, path: string) => string, path = ''): { value: unknown; changed: number } {
  if (typeof value === 'string') {
    const next = fn(value, path);
    return { value: next, changed: next === value ? 0 : 1 };
  }
  const at = (k: string | number) => (path ? `${path}.${k}` : String(k));
  if (Array.isArray(value)) {
    let changed = 0;
    const out = value.map((v, i) => {
      const r = mapStringsAt(v, fn, at(i));
      changed += r.changed;
      return r.value;
    });
    return { value: out, changed };
  }
  if (value && typeof value === 'object') {
    let changed = 0;
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      const r = mapStringsAt(v, fn, at(k));
      changed += r.changed;
      out[k] = r.value;
    }
    return { value: out, changed };
  }
  return { value, changed: 0 };
}

const isObject = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);

/** Round 5 text fixes: only an exact old value at the given page/path is replaced, so admin edits are never overwritten. */
const R5_TEXT: { pages: string[]; path: RegExp; from: RegExp; to: string; why: string }[] = [
  // Team page: the Round 3 wording (R3-3), which skipped this page.
  ...WORDING.map(([from, to]) => ({ pages: ['team'], path: /./, from, to, why: 'wholesale export, not online retail' })),
  { pages: ['team'], path: /^title\.0\.text$/, from: /^Meet\s{2,}$/, to: 'Meet the ', why: 'missing word' },
  {
    pages: ['home'],
    path: /^items\.\d+\.text$/,
    from: /^A\s{2,}service connecting customers with products and sellers\.$/,
    to: 'A future service connecting customers with products and sellers.',
    why: 'missing word; the E-commerce Platform is planned',
  },
  // Placeholder pointed at one country (+92); MAOUAJ's offices are in Guatemala and the USA.
  {
    pages: ['home', 'contact'],
    path: /fields\.phone\.placeholder$/,
    from: /^\+92\s*(?:…|\.\.\.)$/,
    to: 'Your phone number',
    why: 'country-specific placeholder',
  },
  { pages: ['contact'], path: /fields\.phone\.label$/, from: /^Phone\(Optional\)$/, to: 'Phone (optional)', why: 'spacing' },
  {
    pages: ['contact'],
    path: /fields\.organisation\.label$/,
    from: /^Organization\(Optional\)$/,
    to: 'Organization (optional)',
    why: 'spacing',
  },
  {
    pages: ['contact'],
    path: /fields\.organisation\.placeholder$/,
    from: /^xyz@example\.com$/,
    to: 'Company or organization',
    why: 'an email address as the organisation placeholder',
  },
  {
    pages: ['products'],
    path: /animation\.alt$/,
    from: /^Globe showing live transfers, including \$2,300\.00 to New York and R12,800 to Johannesburg, both delivered$/,
    to: 'Animation: money transfers delivered on a dotted globe, each shown with its amount and a delivered status',
    why: 'named cities and currencies for the payment platform (the animation no longer shows them)',
  },
];
/** Home inquiry form: other businesses only appear on their own cards, not as MAOUAJ inquiry topics. */
const NOT_A_MAOUAJ_TOPIC = new RegExp(String.raw`^(?:textile business|${BUSINESS_NAME})$`, 'i');
const R5_SERVICE_TEXT: [RegExp, string][] = [
  [/ This is separate from our existing retail business\./g, ' This is separate from our existing businesses.'],
];

/** Content brief (29 Oct 2026): the status label each product or business must show. */
const BRIEF_STATUS: [RegExp, string][] = [
  [/cashless bus fare/i, 'In development'],
  [/payment\s*(?:\/|&|and)?\s*money[- ]transfer/i, 'In development'],
  [/ride[- ]hailing/i, 'Planned'],
  [/e-?commerce platform/i, 'Planned'],
  [/^textile/i, 'Existing business'],
  [new RegExp(BUSINESS_NAME, 'i'), 'Existing business'],
];
const briefStatus = (title: unknown) => (typeof title === 'string' ? BRIEF_STATUS.find(([re]) => re.test(title))?.[1] : undefined);

/** Sets `status` on every {title, status} object whose title the brief covers. Returns the corrected labels. */
function fixStatuses(value: unknown, log: string[]): unknown {
  if (Array.isArray(value)) return value.map((v) => fixStatuses(v, log));
  if (!isObject(value)) return value;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value)) out[k] = fixStatuses(v, log);
  const want = briefStatus(out.title);
  if (want && typeof out.status === 'string' && out.status !== want) {
    log.push(`status of ${JSON.stringify(out.title)}: ${JSON.stringify(out.status)} -> ${JSON.stringify(want)}`);
    out.status = want;
  }
  return out;
}

/** Report-only checks against the content brief. Blog posts and the legal pages are listed but never changed here. */
const BRIEF_CHECKS: [string, RegExp][] = [
  ['old business-name spelling', /hussain|muallima/i],
  ['"online retail" wording', /online\s+retail|e-?commerce\s+business|existing\s+(?:online\s+)?retail/i],
  [
    'bank-card claim (bus platform uses supported transit cards only)',
    /bank\s*cards?|debit|credit\s*cards?|\bvisa\b|mastercard|any\s+card|all\s+cards/i,
  ],
  [
    'market, currency or payment method named (the brief rules these out for the payment platform)',
    /\b(?:USD|EUR|GBP|PKR|GTQ|MXN|COP|AED|CLP|KSh|countries)\b|[$€£₦¥₱]\s?\d|\bR\$?\d|new york|johannesburg|lagos|são paulo|bogotá|toronto|mobile money|bank transfer|wallet/i,
  ],
  ['placeholder text', /\[(?:add|business|address)[^\]]*\]/i],
];
const LEGAL_PAGES = ['terms', 'privacy'];

function briefNotes(where: string, value: unknown, skip: (path: string) => boolean = () => false) {
  mapStringsAt(value, (v, p) => {
    if (skip(p)) return v;
    for (const [label, re] of BRIEF_CHECKS)
      if (re.test(v)) console.log(`  note (${label}): ${where}${p ? ` ${p}` : ''}: ${JSON.stringify(v)}`);
    return v;
  });
}

async function r5Wording() {
  let rows = 0;
  for (const sec of await prisma.pageSection.findMany({ orderBy: [{ page: 'asc' }, { order: 'asc' }] })) {
    if (LEGAL_PAGES.includes(sec.page)) continue;
    const changes: string[] = [];
    const r = mapStringsAt(sec.content, (v, p) => {
      let next = v;
      for (const rule of R5_TEXT)
        if (rule.pages.includes(sec.page) && rule.path.test(p) && rule.from.test(next)) next = next.replace(rule.from, rule.to);
      if (next !== v) changes.push(`    ${p}: ${JSON.stringify(v)}\n      -> ${JSON.stringify(next)}`);
      return next;
    });
    let content = r.value;
    // Home inquiry form topics.
    if (sec.page === 'home' && isObject(content) && isObject(content.form) && isObject(content.form.fields)) {
      const interest = content.form.fields.interest;
      if (isObject(interest) && Array.isArray(interest.options)) {
        const options = interest.options.filter((o) => !(typeof o === 'string' && NOT_A_MAOUAJ_TOPIC.test(o.trim())));
        if (options.length !== interest.options.length) {
          changes.push(`    form.fields.interest.options: ${JSON.stringify(interest.options)}\n      -> ${JSON.stringify(options)}`);
          content = { ...content, form: { ...content.form, fields: { ...content.form.fields, interest: { ...interest, options } } } };
        }
      }
    }
    const statusLog: string[] = [];
    content = fixStatuses(content, statusLog);
    changes.push(...statusLog.map((s) => `    ${s}`));
    briefNotes(`PageSection ${sec.page}/${sec.key}${sec.visible ? '' : ' (hidden)'}`, content);
    if (!changes.length) continue;
    rows++;
    console.log(`  PageSection ${sec.page}/${sec.key}${sec.visible ? '' : ' (hidden)'}:\n${changes.join('\n')}`);
    if (apply) await prisma.pageSection.update({ where: { id: sec.id }, data: { content: content as Prisma.InputJsonValue } });
  }
  for (const s of await prisma.service.findMany({ orderBy: { order: 'asc' } })) {
    const data: Prisma.ServiceUpdateInput = {};
    const summary = R5_SERVICE_TEXT.reduce((acc, [re, to]) => acc.replace(re, to), s.summary);
    if (summary !== s.summary) data.summary = summary;
    const want = briefStatus(s.title);
    if (want && s.status !== want) data.status = want;
    briefNotes(`Service ${s.slug}${s.visible ? '' : ' (hidden)'}`, {
      title: s.title,
      summary,
      description: s.description,
      ctaLabel: s.ctaLabel,
    });
    if (!Object.keys(data).length) continue;
    rows++;
    for (const [k, v] of Object.entries(data))
      console.log(`  Service ${s.slug}.${k}: ${JSON.stringify(s[k as keyof typeof s])} -> ${JSON.stringify(v)}`);
    if (apply) await prisma.service.update({ where: { id: s.id }, data });
  }
  // Report only: FAQs, site settings, team members and blog posts.
  for (const f of await prisma.faq.findMany()) briefNotes(`Faq ${JSON.stringify(f.question)}`, { question: f.question, answer: f.answer });
  const site = await prisma.siteSettings.findUnique({ where: { id: 1 } });
  if (site)
    briefNotes('SiteSettings', { tagline: site.tagline, nav: site.nav, footer: site.footer, seo: site.seo }, (p) =>
      p.startsWith('footer.offices'),
    );
  for (const t of await prisma.teamMember.findMany()) briefNotes(`TeamMember ${t.id}`, { name: t.name, role: t.role, bio: t.bio });
  for (const p of await prisma.post.findMany())
    briefNotes(`Post ${p.slug} (blog posts are not changed here)`, { title: p.title, excerpt: p.excerpt, body: p.body });
  return rows;
}

/** 58 characters; the same title as the seed (seed-data/home.ts) and the build default (client/src/lib/seo-defaults.ts). */
const R5_HOME_TITLE = homeSeed.seo.title;
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;

async function r5Seo() {
  if (R5_HOME_TITLE.length > TITLE_MAX) throw new Error(`Home title is ${R5_HOME_TITLE.length} characters`);
  const s = await prisma.siteSettings.findUnique({ where: { id: 1 } });
  if (!s) throw new Error('Site settings row (id 1) not found');
  const seo = (isObject(s.seo) ? s.seo : {}) as { default?: Record<string, unknown>; pages?: Record<string, Record<string, unknown>> };
  const next = { ...seo, default: { ...(seo.default ?? {}) }, pages: { ...(seo.pages ?? {}) } };
  let changed = false;
  const shorten = (where: string, obj: Record<string, unknown>) => {
    const title = obj.title;
    if (typeof title !== 'string' || title.length <= TITLE_MAX) return;
    console.log(
      `  SiteSettings.seo.${where}.title (${title.length} chars): ${JSON.stringify(title)}\n    -> ${JSON.stringify(R5_HOME_TITLE)} (${R5_HOME_TITLE.length} chars)`,
    );
    obj.title = R5_HOME_TITLE;
    changed = true;
  };
  if (next.pages.home) {
    next.pages.home = { ...next.pages.home };
    shorten('pages.home', next.pages.home);
  }
  // The default applies to any page without its own title (the home page included).
  shorten('default', next.default);
  for (const [page, v] of Object.entries(next.pages)) {
    const merged = { ...next.default, ...v };
    if (typeof merged.title === 'string' && merged.title.length > TITLE_MAX)
      console.log(`  note: ${page} title is ${merged.title.length} characters: ${JSON.stringify(merged.title)}`);
    if (typeof merged.description === 'string' && merged.description.length > DESCRIPTION_MAX)
      console.log(`  note: ${page} description is ${merged.description.length} characters`);
  }
  if (!changed) return 0;
  if (apply) await prisma.siteSettings.update({ where: { id: 1 }, data: { seo: next as Prisma.InputJsonValue } });
  return 1;
}

/** JSON equality that ignores object key order (Postgres jsonb stores keys in its own order). */
const sortKeys = (_k: string, v: unknown) => (isObject(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : 1))) : v);
const sameJson = (a: unknown, b: unknown) => JSON.stringify(a, sortKeys) === JSON.stringify(b, sortKeys);

const CONTACT_EMAIL = 'info@maouaj.com';
const PLACEHOLDER = /\[(?:business|address)[^\]]*\]/i;

async function contactDetails() {
  const s = await prisma.siteSettings.findUnique({ where: { id: 1 } });
  if (!s) throw new Error('Site settings row (id 1) not found');
  const footer = (s.footer && typeof s.footer === 'object' && !Array.isArray(s.footer) ? s.footer : {}) as Record<string, unknown>;
  const want = { email: CONTACT_EMAIL, phone: OFFICES[0].phone, address: OFFICES[0].address };
  const data: Prisma.SiteSettingsUpdateInput = {};
  for (const k of ['email', 'phone', 'address'] as const) {
    if (s[k] === want[k]) continue;
    if (s[k] && !PLACEHOLDER.test(s[k])) {
      console.log(`  note: SiteSettings.${k} was edited (kept): ${JSON.stringify(s[k])}`);
      continue;
    }
    console.log(`  SiteSettings.${k}: ${JSON.stringify(s[k])} -> ${JSON.stringify(want[k])}`);
    data[k] = want[k];
  }
  const offices = Array.isArray(footer.offices) ? (footer.offices as Record<string, unknown>[]) : [];
  const officesUnset =
    !offices.length || offices.every((o) => !o.name || Object.values(o).some((v) => typeof v === 'string' && PLACEHOLDER.test(v)));
  if (!sameJson(footer.offices ?? null, OFFICES) && !officesUnset)
    console.log(`  note: SiteSettings.footer.offices was edited (kept): ${JSON.stringify(footer.offices)}`);
  else if (!sameJson(footer.offices ?? null, OFFICES)) {
    console.log(`  SiteSettings.footer.offices: ${JSON.stringify(footer.offices ?? null)} -> ${JSON.stringify(OFFICES)}`);
    data.footer = { ...footer, offices: OFFICES } as Prisma.InputJsonValue;
  }
  for (const sec of await prisma.pageSection.findMany()) {
    const found: string[] = [];
    mapStrings(sec.content, (v) => (PLACEHOLDER.test(v) && found.push(v), v));
    for (const v of found) console.log(`  note: placeholder left in PageSection ${sec.page}/${sec.key}: ${JSON.stringify(v)}`);
  }
  if (!Object.keys(data).length) return 0;
  if (apply) await prisma.siteSettings.update({ where: { id: 1 }, data });
  return 1;
}

/* ---------- Round 6 ---------- */

/** Capitalised domain (the Round 1-5 spelling) -> lower case; in prose the business name. Exact old forms only. */
const R6_TEXT: [RegExp, string][] = [
  [/textiles and HossainandMoallema\.com, a wholesale/g, `textiles and ${NAME}, a wholesale`],
  [/\bHossainandMoallema\.com\b/g, DOMAIN],
  [/\bthe MAOUAJ website\b/g, 'the MAOUAJ Technology website'],
];
const r6Fix = (v: string) => R6_TEXT.reduce((acc, [re, to]) => acc.replace(re, to), v);
/** Draft editor notes on the legal pages ("[Confirm …]", "[Insert …]", "[List …]"). */
const EDITOR_NOTE = /\[(?:confirm|insert|list|add)\b[^\]]*\]/i;
/** A "[…]" placeholder sentence inside otherwise real text, e.g. "… portfolio. [Add product offering and introduction.]" */
const PLACEHOLDER_SENTENCE = /\s*\[[^\]]*\]/g;
const LEGAL_SEEDS = { privacy: privacySeed, terms: termsSeed } as const;

async function r6() {
  let rows = 0;
  for (const sec of await prisma.pageSection.findMany({ orderBy: [{ page: 'asc' }, { order: 'asc' }] })) {
    const where = `PageSection ${sec.page}/${sec.key}${sec.visible ? '' : ' (hidden)'}`;
    const legal = LEGAL_SEEDS[sec.page as keyof typeof LEGAL_SEEDS];
    if (legal && sec.key === 'policy') {
      const notes: string[] = [];
      mapStrings(sec.content, (v) => (EDITOR_NOTE.test(v) && notes.push(v), v));
      const want = legal.sections.find((x) => x.key === 'policy')!.content;
      if (sameJson(sec.content, want)) continue;
      if (!notes.length) {
        console.log(`  note: ${where} has no draft notes left (edited in the admin?); kept`);
        continue;
      }
      rows++;
      console.log(`  ${where}: draft policy (${notes.length} editor note(s)) -> client-approved text, effective 16 November 2026`);
      if (apply) await prisma.pageSection.update({ where: { id: sec.id }, data: { content: want as Prisma.InputJsonValue } });
      continue;
    }
    const changes: string[] = [];
    const r = mapStringsAt(sec.content, (v, p) => {
      const next = r6Fix(v);
      if (next !== v) changes.push(`    ${p}: ${JSON.stringify(v)}\n      -> ${JSON.stringify(next)}`);
      return next;
    });
    if (!r.changed) continue;
    rows++;
    console.log(`  ${where}:\n${changes.join('\n')}`);
    if (apply) await prisma.pageSection.update({ where: { id: sec.id }, data: { content: r.value as Prisma.InputJsonValue } });
  }
  for (const s of await prisma.service.findMany({ orderBy: { order: 'asc' } })) {
    const data: Prisma.ServiceUpdateInput = {};
    if (r6Fix(s.title) !== s.title) data.title = r6Fix(s.title);
    const summary = r6Fix(s.summary).replace(PLACEHOLDER_SENTENCE, '').trim();
    if (summary !== s.summary) {
      if (summary) data.summary = summary;
      else console.log(`  note: Service ${s.slug}.summary is only a placeholder; write a real one in the admin`);
    }
    if (!Object.keys(data).length) continue;
    rows++;
    for (const [k, v] of Object.entries(data))
      console.log(`  Service ${s.slug}.${k}: ${JSON.stringify(s[k as keyof typeof s])} -> ${JSON.stringify(v)}`);
    if (apply) await prisma.service.update({ where: { id: s.id }, data });
  }
  const site = await prisma.siteSettings.findUnique({ where: { id: 1 } });
  if (site && isObject(site.seo)) {
    const r = mapStringsAt(site.seo, (v) => r6Fix(v));
    if (r.changed) {
      rows++;
      console.log(`  SiteSettings.seo: ${r.changed} text value(s) ("the MAOUAJ website" / domain spelling)`);
      if (apply) await prisma.siteSettings.update({ where: { id: 1 }, data: { seo: r.value as Prisma.InputJsonValue } });
    }
  }
  const placeholders = (await prisma.teamMember.findMany({ where: { visible: true } })).filter(
    (t) => /^full\s+name$/i.test(t.name.trim()) || /^role\s*\/\s*title$/i.test(t.role.trim()),
  );
  for (const t of placeholders)
    console.log(`  TeamMember ${t.id} (${JSON.stringify(t.name)}, ${JSON.stringify(t.role)}): visible -> false`);
  if (placeholders.length) {
    rows += placeholders.length;
    if (apply) await prisma.teamMember.updateMany({ where: { id: { in: placeholders.map((t) => t.id) } }, data: { visible: false } });
  }
  const authors = await prisma.post.findMany({ where: { author: 'MAOUAJ Team' }, select: { id: true, slug: true } });
  for (const p of authors) console.log(`  Post ${p.slug}.author: "MAOUAJ Team" -> "MAOUAJ Technology Team"`);
  if (authors.length) {
    rows += authors.length;
    if (apply)
      await prisma.post.updateMany({ where: { id: { in: authors.map((p) => p.id) } }, data: { author: 'MAOUAJ Technology Team' } });
  }
  return rows;
}

/* ---------- Round 6b: US English, updated legal text, bus amounts, payment post summaries ---------- */

/** SHA-256 of the Round 6 approved policy content (key-sorted JSON), replaced by the updated text (US spelling,
 * optional phone/organization fields, both companies named). Any other version, e.g. an admin edit, is kept. */
const R6_APPROVED_POLICY_SHA: Record<string, string> = {
  privacy: 'c082bed3c73347f880d61d8d12e0091fbe3970d288d4045ba4f87a8eccd56965',
  terms: '5a04adcf3bc6629c73e89d2e4de0fb014834ae6827341939c639e2133275cec8',
};
const sha = (v: unknown) => crypto.createHash('sha256').update(JSON.stringify(v, sortKeys)).digest('hex');
/** Exact old values only (page, dotted path, old text). */
const R6B_TEXT: { pages: string[]; path: RegExp; from: RegExp; to: string }[] = [
  { pages: ['home', 'about', 'team'], path: /./, from: /rely on every day: travelling,/g, to: 'rely on every day: traveling,' },
  { pages: ['about'], path: /^tags\.\d+$/, from: /^Travelling$/, to: 'Traveling' },
  { pages: ['home'], path: /fields\.organisation\.label$/, from: /^Organisation \(optional\)$/, to: 'Organization (optional)' },
  { pages: ['products'], path: /animation\.alt$/, from: /showing a \$2\.75 fare paid/, to: 'showing a 2.75 fare paid' },
];
/** The two payment posts were seeded with the bus-fare summary. */
const BUS_SUMMARY = 'Add balance, tap a supported transit card on the bus, receive the result and review your history.';
const PAYMENT_POST_IDS = ['seed-post-home-payment', 'seed-post-home-payment-2'];

async function r6b() {
  let rows = 0;
  for (const sec of await prisma.pageSection.findMany({ orderBy: [{ page: 'asc' }, { order: 'asc' }] })) {
    const where = `PageSection ${sec.page}/${sec.key}${sec.visible ? '' : ' (hidden)'}`;
    const legal = LEGAL_SEEDS[sec.page as keyof typeof LEGAL_SEEDS];
    if (legal && sec.key === 'policy') {
      const want = legal.sections.find((x) => x.key === 'policy')!.content;
      if (sameJson(sec.content, want)) continue;
      if (sha(sec.content) !== R6_APPROVED_POLICY_SHA[sec.page]) {
        console.log(`  note: ${where} is not the Round 6 approved text (draft: run --step=r6; or edited in the admin); kept`);
        continue;
      }
      rows++;
      console.log(
        `  ${where}: Round 6 approved text -> updated text (docs/legal/${sec.page === 'privacy' ? 'privacy-policy' : 'terms-of-use'}.md)`,
      );
      if (apply) await prisma.pageSection.update({ where: { id: sec.id }, data: { content: want as Prisma.InputJsonValue } });
      continue;
    }
    const changes: string[] = [];
    const r = mapStringsAt(sec.content, (v, p) => {
      let next = v;
      for (const rule of R6B_TEXT) if (rule.pages.includes(sec.page) && rule.path.test(p)) next = next.replace(rule.from, rule.to);
      if (next !== v) changes.push(`    ${p}: ${JSON.stringify(v)}\n      -> ${JSON.stringify(next)}`);
      return next;
    });
    if (!r.changed) continue;
    rows++;
    console.log(`  ${where}:\n${changes.join('\n')}`);
    if (apply) await prisma.pageSection.update({ where: { id: sec.id }, data: { content: r.value as Prisma.InputJsonValue } });
  }
  const want = Object.fromEntries(posts.filter((p) => PAYMENT_POST_IDS.includes(p.id)).map((p) => [p.slug, p.excerpt]));
  for (const p of await prisma.post.findMany({ where: { excerpt: BUS_SUMMARY } })) {
    const excerpt = want[p.slug];
    if (!excerpt) continue; // the bus-fare post keeps its (correct) summary
    rows++;
    console.log(`  Post ${p.slug}.excerpt: ${JSON.stringify(p.excerpt)}\n    -> ${JSON.stringify(excerpt)}`);
    if (apply) await prisma.post.update({ where: { id: p.id }, data: { excerpt } });
  }
  return rows;
}

/* ---------- Round 7 ---------- */

const OLD_EMAIL = /info@maouajtechnology\.com/gi;
const fixEmail = (v: string) => v.replace(OLD_EMAIL, CONTACT_EMAIL);

/** String and JSON fields of one row with the old email replaced; only changed fields are returned. */
function emailChanges(row: Record<string, unknown>, where: string): Record<string, unknown> {
  const data: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(row)) {
    if (k === 'id') continue;
    if (typeof v === 'string') {
      if (fixEmail(v) !== v) data[k] = fixEmail(v);
    } else if (v && typeof v === 'object' && !(v instanceof Date)) {
      const r = mapStringsAt(v, (x) => fixEmail(x));
      if (r.changed) data[k] = r.value;
    }
  }
  for (const k of Object.keys(data)) console.log(`  ${where}.${k}: info@maouajtechnology.com -> ${CONTACT_EMAIL}`);
  return data;
}

async function r7Email() {
  let rows = 0;
  const site = await prisma.siteSettings.findUnique({ where: { id: 1 } });
  if (site) {
    const data = emailChanges(site, 'SiteSettings');
    if (Object.keys(data).length) {
      rows++;
      if (apply) await prisma.siteSettings.update({ where: { id: 1 }, data: data as Prisma.SiteSettingsUpdateInput });
    }
  }
  for (const sec of await prisma.pageSection.findMany()) {
    const data = emailChanges({ content: sec.content }, `PageSection ${sec.page}/${sec.key}`);
    if (!Object.keys(data).length) continue;
    rows++;
    if (apply) await prisma.pageSection.update({ where: { id: sec.id }, data: data as Prisma.PageSectionUpdateInput });
  }
  for (const s of await prisma.service.findMany()) {
    const data = emailChanges(s, `Service ${s.slug}`);
    if (!Object.keys(data).length) continue;
    rows++;
    if (apply) await prisma.service.update({ where: { id: s.id }, data: data as Prisma.ServiceUpdateInput });
  }
  for (const p of await prisma.post.findMany()) {
    const data = emailChanges(p, `Post ${p.slug}`);
    if (!Object.keys(data).length) continue;
    rows++;
    if (apply) await prisma.post.update({ where: { id: p.id }, data: data as Prisma.PostUpdateInput });
  }
  for (const f of await prisma.faq.findMany()) {
    const data = emailChanges(f, `Faq ${f.id}`);
    if (!Object.keys(data).length) continue;
    rows++;
    if (apply) await prisma.faq.update({ where: { id: f.id }, data: data as Prisma.FaqUpdateInput });
  }
  return rows;
}

/* ---------- Round 8 ---------- */

async function r8Team() {
  let rows = 0;
  for (const m of teamMembers) {
    const existing =
      (await prisma.teamMember.findUnique({ where: { id: m.id } })) ?? (await prisma.teamMember.findFirst({ where: { name: m.name } }));
    if (existing) {
      const differs = (['name', 'role', 'bio', 'order', 'visible'] as const).filter((k) => existing[k] !== m[k]);
      console.log(
        differs.length
          ? `  note: TeamMember ${existing.id} (${JSON.stringify(m.name)}) is already there; kept (differs in: ${differs.join(', ')})`
          : `  TeamMember ${JSON.stringify(m.name)} is already there`,
      );
      continue;
    }
    const file = path.basename(m.photo);
    await newImageUrl(file.replace(/-1x\.webp$/, '-2x.webp')); // the 2x file must sit next to the 1x one
    const photo = await newImageUrl(file);
    rows++;
    console.log(`  TeamMember ${JSON.stringify(m.name)} (${m.role}, order ${m.order}): add, photo ${photo}`);
    if (apply) await prisma.teamMember.create({ data: { ...m, photo } });
  }
  return rows;
}

/* ---------- Round 10 ---------- */

/** The images --step=r10-leadership replaces: the stock photo and the earlier founder crops. */
const OLD_LEADER_IMAGE = /^(?:https:\/\/[^\s"'()]+\/|\/uploads\/)seed\/(?:team-vision-card|team-founder-1x|team-founder-v2-1x)\.webp$/;
const FOUNDER = {
  image: 'founder-full.webp',
  image2x: 'founder-full@2x.webp',
  imageWidth: 552,
  imageHeight: 690,
  imageAlt: 'Portrait of Saleh Ahmed, Founder and CEO',
  name: 'Saleh Ahmed',
  title: 'Founder and CEO',
};
const TEAM_PLACEHOLDER_TEXT = 'Names, roles and brief professional biographies will be added here.';
const TEAM_PLACEHOLDER = /\s*Names, roles and brief professional biographies will be added here\./g;

/** The placeholder sentence removed from every string; an object key left empty by that is dropped. */
function withoutTeamPlaceholder(value: unknown): { value: unknown; changed: boolean } {
  if (typeof value === 'string') {
    // Only strings holding the sentence are touched (others keep their exact spacing, e.g. "Meet the ").
    if (!value.includes(TEAM_PLACEHOLDER_TEXT)) return { value, changed: false };
    return { value: value.replace(TEAM_PLACEHOLDER, '').trim(), changed: true };
  }
  if (Array.isArray(value)) {
    const items = value.map(withoutTeamPlaceholder);
    return items.some((r) => r.changed) ? { value: items.map((r) => r.value), changed: true } : { value, changed: false };
  }
  if (isObject(value)) {
    let changed = false;
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      const r = withoutTeamPlaceholder(v);
      changed ||= r.changed;
      if (r.changed && r.value === '') continue;
      out[k] = r.value;
    }
    return changed ? { value: out, changed } : { value, changed: false };
  }
  return { value, changed: false };
}

async function r10Leadership() {
  let rows = 0;
  for (const sec of await prisma.pageSection.findMany({ orderBy: [{ page: 'asc' }, { order: 'asc' }] })) {
    const where = `PageSection ${sec.page}/${sec.key}${sec.visible ? '' : ' (hidden)'}`;
    const cleaned = withoutTeamPlaceholder(sec.content);
    let content = (isObject(cleaned.value) ? cleaned.value : {}) as Record<string, unknown>;
    const changes: string[] = [];
    if (cleaned.changed) changes.push('removed "Names, roles and brief professional biographies will be added here."');
    if (sec.page === 'team' && sec.key === 'leadership') {
      const image = typeof content.image === 'string' ? content.image : '';
      if (image.endsWith(`seed/${FOUNDER.image}`)) {
        // already the whole founder photo
      } else if (!OLD_LEADER_IMAGE.test(image)) {
        console.log(`  note: ${where} image is ${JSON.stringify(image)} (set in the admin?); kept`);
      } else {
        const image2x = await newImageUrl(FOUNDER.image2x);
        const url = await newImageUrl(FOUNDER.image);
        content = { ...content, ...FOUNDER, image: url, image2x };
        changes.push(`image ${JSON.stringify(image)} -> ${JSON.stringify(url)} (whole photo, 2x ${JSON.stringify(image2x)})`);
        changes.push(`name/title -> "${FOUNDER.name}", "${FOUNDER.title}"; alt -> "${FOUNDER.imageAlt}"`);
      }
    }
    if (!changes.length) continue;
    rows++;
    console.log(`  ${where}:\n    ${changes.join('\n    ')}`);
    if (apply) await prisma.pageSection.update({ where: { id: sec.id }, data: { content: content as Prisma.InputJsonValue } });
  }
  return rows;
}

/* ---------- Redesign (December 2026): design text for sections, navigation and footer ---------- */

/** SHA-256 (key-sorted JSON) of each section's content as seeded before the redesign; only these exact values change. */
const REDESIGN_OLD_SECTION_SHA: Record<string, string> = {
  'home/hero': '22031b07c5ab3c480103aca3db16a3edcad76bb80c27f932c67e2e4ceb17a66b',
  'home/products': 'e568f5abc30fc3b03011e5e1eef4aebd3cd6c4f7677f32cf9b0198f0f3f5e8be',
  'home/busfare': '5875cd1b91d06cfd541722e666008e53dda6ac8fdaf64750e2db82f569e40408',
  'home/payment': 'f70beddb4e40dfb039eead29fd6d670438afd3d9698b963f4b73c4ebe5f2a15a',
  'home/focus': '094a04ee15f2da21604c4f2161b081073037b58c4f42d40e50adc6269e147d3d',
  'home/projects': 'ded0069a45cb70210ce669c8fbfbd77d9052950e8e9b15b85c4ff759046ed1c7',
  'home/faq': 'e5e3d9f81e302f60b12376b26f4b326567ab1674f82111529bca528b3ff78beb',
  'home/blog': '0f302d0663b9cb81b6bb4643eacb4594929a895ae08ff9e13538713f8221c0da',
  'home/cta': '78f3477366e550ce60f09d426df53e55bced9cc1670022eee363cc02acf09abc',
  'home/contact': 'ac1c8b80f93befad5695c85e4263f230f4060c165f6f6e757095f300c4b562b1',
  'products/hero': 'dd2e527c0d85845b394acb255f457a77e79fdaa8dd25c002159a4cf871e06f4a',
  'products/busFare': '854dafcbcd44cfed08453d75c17b9d3d6cdb57ff7d7a30eae3b6ee63bfe1dead',
  'products/payment': '6b8955adfb7daf80898f56144eef3f77164c6593a3d5a6170325723ace20328a',
  'projects/hero': 'f3ed0f804591793f16c86b84690a03da37f9d0aaa1e24a56aa3274923a0444c5',
  'vision/hero': '14f168a26067fc8b647de7d077f803cfc3f78fdfdbc7c1f1d65242fbd68ba159',
  'vision/vision-mission': '22791133fbd41ef8e4f214311bfd861c199da0cba14f2780bd45aa015ffd424f',
  'vision/pillars': 'd11d45db43ea85ad9064d15dd007ac330be21e43159a7c5c5cb8c88e66f9a978',
  'vision/roadmap': 'b5ca5e1b931c32175b133ef14893a65649ca7935004eb3750f87d95cfd0a73c0',
  'about/hero': 'cb65f09bb5f6298ce74f19c841701701d381e323fb850df2946026a85455679a',
  'about/who-we-are': '7465c98ff73111d4ec25db8608c1a26c8caa22df9c249d7c247ec43b01deac4b',
  'about/areas': '14a039c234f494e46d5bfb7aacc61a3f079eb60dc71a0ac88e6f0bec36166ac2',
  'team/hero': '8aa67a5afbe502ecf7299753af192e936dcbf17383e10b0607180a6257d152ae',
  'team/leadership': '32cd30d027d1b8a1f5b8c122a53220acebbd83308ce127fbee260d58cb0e28ff',
  'team/team-carousel': 'e826479d2c7f5af7716f38327aaf71b2ea86810f0b414ef17516560e8a64ca67',
  'blog/hero': '6a5e9363e0efecc14b69a352fa18f896ca38b5fe4b020f09533ef4fb8cf20a2f',
  'blog/articles': '1561a5005fd7f93ca8e7377d95a81365087465cd9a8ff6ea022cfc1478537cfe',
  'contact/hero': '0944e9a3d172e4765b331c8c9e76053e70e65d92d1042446ca5871f7e3659b7a',
  'contact/topics': '968ddf0dedabe35fad146bd872571392b61f9934b4d18d2a13e576f7b2a5d0b0',
  'contact/details': '0c51db5a19d9a94ea958f6ea1b37e752f23c27a835438f2fa6c40500a2eed835',
  'contact/form': 'fb814f583d0050b5d3f72e548f4630a1d9ef2304a3d39459e9f2c8cec8ca4202',
  'privacy/hero': '37f13fe2217c620897b01923ccc843007d38a0b8323a98c3167648382d694831',
  'terms/hero': 'ef422a80798ef706d2752bb6feae2f9418ad928505949b8be89dcd7a87bf1b2e',
};
const REDESIGN_OLD_NAV_SHA = 'd522acd85f5e00479929bb6b6df9b2ca637ed6d08618afc7b459cf49b164be38';
const REDESIGN_OLD_FOOTER_COLUMNS_SHA = 'c863df9e68c79b89b5b887ff4175ece24eb4d38963a467e7c48a66e09b6ea2b2';

/** Old seed photo (base name) -> its replacement in server/seed-media, for the brand clean-up of the redesign. */
const REDESIGN_IMAGES: Record<string, string> = {
  'project-cashless-bus': 'project-cashless-bus-v2.webp', // was a third-party ticketing app and ticket machine
  'project-payment': 'project-payment-v2.webp', // was another company's transfer app
  'project-ecommerce': 'project-ecommerce-v2.webp', // was a third-party shopping app
  'project-ride-hailing': 'project-ride-hailing-v2.webp', // was a stock photo with a watermark
  'project-hossain-moallema-warehouse': 'project-hossain-moallema-warehouse-v2.webp', // container brand blurred
  'project-hossain-moallema-warehouse-2x': 'project-hossain-moallema-warehouse-2x-v2.webp',
  'home-blog-1': 'home-blog-1-v2.webp', // coach operator lettering blurred
  'home-blog-2': 'home-blog-2-v2.webp', // card reader brand and wallet screen blurred
  'blog-featured-bus': 'blog-featured-bus-v2.webp', // bus operator emblem blurred
  'blog-payment': 'blog-payment-v2.webp', // wallet screen with a card brand blurred
  'blog-laptop': 'blog-laptop-v2.webp', // shop name and address bar blurred
};
const OLD_SEED_IMAGE = /^(?:https:\/\/[^\s"'()]+\/|\/uploads\/)seed\/([a-z0-9-]+)\.(?:webp|png|jpe?g)$/;

/** The replacement URL when `url` is still one of the old seed photos, else undefined. */
async function redesignImage(url: unknown, urls: Map<string, string>): Promise<string | undefined> {
  const base = typeof url === 'string' ? OLD_SEED_IMAGE.exec(url)?.[1] : undefined;
  const file = base ? REDESIGN_IMAGES[base] : undefined;
  if (!file) return undefined;
  if (!urls.has(file)) urls.set(file, await newImageUrl(file));
  return urls.get(file);
}

async function redesignImages() {
  let rows = 0;
  const urls = new Map<string, string>();
  for (const svc of await prisma.service.findMany()) {
    const data: Prisma.ServiceUpdateInput = {};
    const image = await redesignImage(svc.image, urls);
    if (image) data.image = image;
    const extra = isObject(svc.extra) ? svc.extra : null;
    const image2x = await redesignImage(extra?.image2x, urls);
    if (extra && image2x) data.extra = { ...extra, image2x } as Prisma.InputJsonValue;
    if (!Object.keys(data).length) continue;
    rows++;
    console.log(`  Service ${svc.slug}: ${[image && 'image', image2x && 'extra.image2x'].filter(Boolean).join(' + ')} -> cleaned photo`);
    if (apply) await prisma.service.update({ where: { id: svc.id }, data });
  }
  for (const post of await prisma.post.findMany()) {
    const image = await redesignImage(post.image, urls);
    if (!image) continue;
    rows++;
    console.log(`  Post ${post.slug}: image -> cleaned photo`);
    if (apply) await prisma.post.update({ where: { id: post.id }, data: { image } });
  }
  return rows;
}

async function redesign() {
  let rows = await redesignImages();
  const seeds = new Map<string, PageSeed>();
  const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../prisma/seed-data');
  for (const page of new Set(Object.keys(REDESIGN_OLD_SECTION_SHA).map((k) => k.split('/')[0]))) {
    const js = path.join(dir, `${page}.js`);
    const mod = (await import(pathToFileURL(fs.existsSync(js) ? js : js.replace(/\.js$/, '.ts')).href)) as { default: PageSeed };
    seeds.set(page, mod.default);
  }
  for (const [id, oldSha] of Object.entries(REDESIGN_OLD_SECTION_SHA)) {
    const [page, key] = id.split('/');
    const want = seeds.get(page)?.sections.find((x) => x.key === key)?.content;
    const sec = await prisma.pageSection.findFirst({ where: { page, key } });
    if (!sec || want === undefined) continue; // the seed adds missing sections
    if (sameJson(sec.content, want)) continue;
    if (sha(sec.content) !== oldSha) {
      console.log(`  note: PageSection ${id} was edited in the admin; kept (the page shows design text for missing fields)`);
      continue;
    }
    rows++;
    console.log(`  PageSection ${id}: previous seed content -> redesign content`);
    if (apply) await prisma.pageSection.update({ where: { id: sec.id }, data: { content: want as Prisma.InputJsonValue } });
  }
  const site = await prisma.siteSettings.findUnique({ where: { id: 1 } });
  if (site) {
    const data: Prisma.SiteSettingsUpdateInput = {};
    if (!sameJson(site.nav, seedSettings.nav)) {
      if (sha(site.nav) === REDESIGN_OLD_NAV_SHA) data.nav = seedSettings.nav as Prisma.InputJsonValue;
      else console.log('  note: SiteSettings.nav was edited in the admin; kept');
    }
    const footer = isObject(site.footer) ? site.footer : null;
    const wantColumns = (seedSettings.footer as { columns: unknown }).columns;
    if (footer && !sameJson(footer.columns, wantColumns)) {
      if (sha(footer.columns) === REDESIGN_OLD_FOOTER_COLUMNS_SHA)
        data.footer = { ...footer, columns: wantColumns } as Prisma.InputJsonValue;
      else console.log('  note: SiteSettings.footer.columns were edited in the admin; kept');
    }
    for (const k of Object.keys(data))
      console.log(`  SiteSettings.${k === 'footer' ? 'footer.columns' : k}: previous seed labels -> design labels`);
    if (Object.keys(data).length) {
      rows++;
      if (apply) await prisma.siteSettings.update({ where: { id: 1 }, data });
    }
  }
  const post = await prisma.post.findUnique({ where: { id: 'seed-post-blog-company-news' } });
  if (post?.category === 'Company News') {
    rows++;
    console.log('  Post seed-post-blog-company-news.category: "Company News" -> "Company news"');
    if (apply) await prisma.post.update({ where: { id: post.id }, data: { category: 'Company news' } });
  }
  return rows;
}

const report = (n: number, what: string) => console.log(n ? `${n} ${what} ${apply ? 'updated' : 'would change'}.` : 'Nothing to change.');

const steps: Record<string, () => Promise<void>> = {
  names: async () => {
    console.log('Business name / link:');
    report(await businessName(), 'row(s)');
    console.log('Blog date labels:');
    report(await dateLabels(), 'post(s)');
  },
  image: async () => {
    console.log(`Business image -> ${NEW_IMAGE}:`);
    report(await renameImage(), 'row(s)');
  },
  'r3-card': async () => {
    console.log('hossainandmoallema.com card (description, image, link):');
    report(await businessCard(), 'row(s)');
  },
  'r3-wording': async () => {
    console.log('Hossain and Moallema wording (wholesale export, not online retail):');
    report(await businessWording(), 'section(s)');
  },
  'r3-contact': async () => {
    console.log('Contact details (email, MAOUAJ offices):');
    report(await contactDetails(), 'row(s)');
  },
  'r5-wording': async () => {
    console.log('Round 5 wording and content-brief check (team page, home form, contact form, payment animation, status labels):');
    report(await r5Wording(), 'row(s)');
  },
  'r5-seo': async () => {
    console.log(`SEO titles (${TITLE_MAX} characters or less):`);
    report(await r5Seo(), 'row(s)');
  },
  r6: async () => {
    console.log('Round 6: domain spelling, legal pages, placeholder text, placeholder team cards, post author:');
    report(await r6(), 'row(s)');
  },
  r6b: async () => {
    console.log('Round 6b: US spelling, updated legal text, bus fare amounts, payment post summaries:');
    report(await r6b(), 'row(s)');
  },
  'r7-email': async () => {
    console.log(`Round 7: MAOUAJ email -> ${CONTACT_EMAIL}:`);
    report(await r7Email(), 'row(s)');
  },
  'r8-team': async () => {
    console.log('Round 8: real team members (Uzair Bin Abdul Hameed, Ahmed):');
    report(await r8Team(), 'row(s)');
  },
  'r9-founder-photo': async () => {
    console.log('Round 9 (founder photo crop) is superseded by --step=r10-leadership; nothing to do here.');
  },
  'r10-leadership': async () => {
    console.log('Round 10: "Our leadership" (whole founder photo, name and title) and the team placeholder sentence:');
    report(await r10Leadership(), 'row(s)');
  },
  redesign: async () => {
    console.log('Redesign (December 2026): design text for page sections, header navigation and footer columns:');
    report(await redesign(), 'row(s)');
  },
  'seed-ids': async () => {
    console.log('Seed services/posts -> fixed ids:');
    report(await adoptSeedIds(prisma, { apply, log: console.log }), 'row(s)');
  },
};

async function main() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set');
  const run = steps[step];
  if (!run) throw new Error(`Unknown --step=${step}. Steps: ${Object.keys(steps).join(', ')}`);
  console.log(`Step "${step}": ${apply ? 'applying…' : 'dry run (nothing is written; pass --apply to write)'}`);
  await run();
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
