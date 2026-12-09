import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Fleet 5.3 — подписки на GLM и Qwen от TechCatalyst';

export default function FleetShareImage() {
  return new ImageResponse(
    (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', height: '100%', padding: 64, backgroundColor: '#0c1228', color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 32 }}>
          <span style={{ marginRight: 12, color: '#8392ff' }}>▲</span> TechCatalyst
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 136, fontWeight: 700, letterSpacing: -7 }}>
            Fleet <span style={{ marginLeft: 26, color: '#8392ff' }}>5.3</span>
          </div>
          <div style={{ display: 'flex', marginTop: 12, fontSize: 58 }}>Подписки на GLM и Qwen</div>
        </div>
        <div style={{ display: 'flex', paddingTop: 22, borderTop: '2px solid #303b65', color: '#c7cfea', fontSize: 30 }}>
          Для команд разработки и партнёров
        </div>
      </div>
    ),
    size,
  );
}
