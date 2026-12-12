/** Author types shared by the server (DB, API), the dashboard and the public pages. */

export const AUTHOR_ROLES = ['founder', 'co-founder', 'lead', 'contributor'] as const;
export type AuthorRole = (typeof AUTHOR_ROLES)[number];

export const AUTHOR_ROLE_LABEL: Record<AuthorRole, string> = {
  founder: 'Founder',
  'co-founder': 'Co-founder',
  lead: 'Team lead',
  contributor: 'Contributor',
};

/** Founders and co-founders are listed first on the Studio page. */
export const isFounderRole = (role: AuthorRole) =>
  role === 'founder' || role === 'co-founder';

export interface AuthorLink {
  label: string;
  url: string;
}

export interface AuthorInput {
  name: string;
  slug: string;
  /** Job title shown under the name, e.g. "Founder & SEO Lead". */
  jobTitle: string;
  role: AuthorRole;
  bio: string;
  photoAlt: string;
  /** LinkedIn first, then any other profiles. Used as schema.org `sameAs`. */
  links: AuthorLink[];
  expertise: string[];
  /** Lower numbers appear first inside the same role group. */
  sortOrder: number;
  /** Draft authors are hidden from the public site. */
  status: 'draft' | 'published';
}

export interface AuthorRecord extends AuthorInput {
  id: number;
  /** Site path of the uploaded photo, or '' when none is uploaded. */
  photoUrl: string;
  createdAt: string;
  updatedAt: string;
}

/** Uploaded photos: allowed types and size, checked again on the server. */
export const PHOTO_MAX_BYTES = 1_000_000;
/** What may be uploaded; the photo is optimized down before it is stored. */
export const PHOTO_UPLOAD_MAX_BYTES = 4_000_000;
export const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;

/** The public subset of an author, attached to articles. */
export interface ArticleAuthor {
  id: number;
  slug: string;
  name: string;
  jobTitle: string;
  role: AuthorRole;
  photoUrl: string;
  photoAlt: string;
  bio: string;
  links: AuthorLink[];
  expertise: string[];
}

export const EMPTY_AUTHOR: AuthorInput = {
  name: '',
  slug: '',
  jobTitle: '',
  role: 'contributor',
  bio: '',
  photoAlt: '',
  links: [{ label: 'LinkedIn', url: '' }],
  expertise: [],
  sortOrder: 0,
  status: 'draft',
};

const ROLE_RANK: Record<AuthorRole, number> = {
  founder: 0,
  'co-founder': 1,
  lead: 2,
  contributor: 3,
};

/** Founders first, then leads, then contributors; manual order inside a group. */
export function compareAuthors(
  a: { role: AuthorRole; sortOrder: number; name: string },
  b: { role: AuthorRole; sortOrder: number; name: string }
) {
  return (
    ROLE_RANK[a.role] - ROLE_RANK[b.role] ||
    a.sortOrder - b.sortOrder ||
    a.name.localeCompare(b.name)
  );
}

export const toArticleAuthor = (a: AuthorRecord): ArticleAuthor => ({
  id: a.id,
  slug: a.slug,
  name: a.name,
  jobTitle: a.jobTitle,
  role: a.role,
  photoUrl: a.photoUrl,
  photoAlt: a.photoAlt,
  bio: a.bio,
  links: a.links,
  expertise: a.expertise,
});
