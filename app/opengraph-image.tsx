import { ImageResponse } from 'next/og';
import { OG_IMAGE } from '@/lib/seo';

export const alt = OG_IMAGE.alt;
export const size = { width: OG_IMAGE.width, height: OG_IMAGE.height };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#F6F4EF',
          color: '#141414',
          border: '16px solid #141414',
        }}
      >
        <div style={{ display: 'flex', fontSize: 34, color: '#2438A6' }}>
          hand-crafted digital growth
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 132 }}>SPPEEDY™</div>
          <div style={{ display: 'flex', fontSize: 46 }}>
            Creative studio in Kanpur, Uttar Pradesh
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            alignSelf: 'flex-start',
            padding: '16px 28px',
            background: '#FACC15',
            border: '4px solid #141414',
            borderRadius: 60,
            fontSize: 30,
          }}
        >
          SMM · SEO · Marketing · Video · Software
        </div>
      </div>
    ),
    size
  );
}
