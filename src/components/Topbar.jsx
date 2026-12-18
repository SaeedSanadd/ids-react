import { useEffect, useState } from 'react';
import Icon from './Icon';
import { Avatar, IconButton } from './ui';
import { clockLine } from '../lib/utils';

function Clock() {
  const [now, setNow] = useState(() => clockLine());
  useEffect(() => {
    const timer = setInterval(() => setNow(clockLine()), 30000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="text-right text-[12.5px] leading-[1.35] font-medium text-txt-2 tablet:hidden">
      <strong className="block text-[13px] text-txt">{now.time}</strong>
      {now.date}
    </div>
  );
}

export default function Topbar({ title, subtitle, username, onMenu }) {
  return (
    <header className="sticky top-0 z-50 flex h-[72px] items-center gap-4 border-b border-line bg-[rgba(255,255,255,.85)] px-7 backdrop-blur-[10px] tablet:px-4">
      <IconButton className="hidden tablet:inline-flex" onClick={onMenu}>
        <span><Icon name="menu" /></span>
      </IconButton>
      <div className="min-w-0">
        <h1 className="font-poppins text-[19px] font-bold">{title}</h1>
        <p className="truncate text-[12.5px] text-txt-2 tablet:max-w-[46vw] mobile:hidden">{subtitle}</p>
      </div>
      <div className="ml-auto flex items-center gap-3.5">
        <Clock />
        <Avatar size="top">{username[0]}</Avatar>
      </div>
    </header>
  );
}
