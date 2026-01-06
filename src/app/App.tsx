import { useEffect, useState } from 'react';
import DesktopLayout from '../imports/Desktop';
import TabletLayout from '../imports/Tablet';
import MobileLayout from '../imports/Mobile';

export default function App() {
  const [viewport, setViewport] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');

  useEffect(() => {
    const checkViewport = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setViewport('mobile');
      } else if (width < 1280) {
        setViewport('tablet');
      } else {
        setViewport('desktop');
      }
    };

    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      {viewport === 'mobile' && <MobileLayout />}
      {viewport === 'tablet' && <TabletLayout />}
      {viewport === 'desktop' && <DesktopLayout />}
    </div>
  );
}
