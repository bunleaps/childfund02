import type { Photo } from '../../lib/siteContent';
import Picture from './Picture';

type LogoItem = {
  name: string;
  logo: Photo;
  url?: string;
};

export default function LogoGrid({ items }: { items: LogoItem[] }) {
  return (
    <div className="logo-grid">
      {items.map((item) => {
        const cardContent = (
          <>
            <Picture image={item.logo} className="logo-image" />
            <span className="logo-label">{item.name}</span>
          </>
        );

        return (
          <div className="logo-card" key={item.name}>
            {item.url ? (
              <a className="logo-inner" href={item.url} target="_blank" rel="noreferrer">
                {cardContent}
              </a>
            ) : (
              <div className="logo-inner">{cardContent}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}
