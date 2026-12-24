import React from 'react';
import { APP_BRAND } from '../../data/mockData';

export interface FooterBarProps {
  readonly isFocusDimmed: boolean;
}

export const FooterBar: React.FC<FooterBarProps> = ({ isFocusDimmed }) => {
  return (
    <footer
      className={`w-full py-5 px-6 transition-opacity duration-300 ${
        isFocusDimmed ? 'opacity-10' : 'opacity-80'
      }`}
    >
      <div className="max-w-stage-max mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-muted dark:text-muted">
        <span>{APP_BRAND.footerLeft}</span>
        <span>{APP_BRAND.footerRight}</span>
      </div>
    </footer>
  );
};

export default FooterBar;
