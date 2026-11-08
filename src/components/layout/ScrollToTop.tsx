import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {anchorId,waitForSection} from '../../utils/sectionNavigation';

export const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const id=anchorId(hash);
    if(id)return waitForSection(id);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, hash?key:undefined]);

  return null;
};
