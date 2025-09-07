'use client';

import React from 'react';
import Link from 'next/link';
import { Ship } from 'lucide-react';

const Logo = () => {
  return (
    <Link href="/" className="flex items-center space-x-3">
      <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center shadow-lg">
        <Ship className="w-6 h-6 text-orange-300" />
      </div>
      <h1 className="text-xl font-bold text-slate-200">
        Survive the Titanic
      </h1>
    </Link>
  );
};

export default Logo; 