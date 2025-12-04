"use client";

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CreateChallengeButton() {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2 }}
    >
      <Link href="/challenges/create">
        <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium shadow-lg shadow-indigo-600/20 border-0 h-10 px-5 rounded-md flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-amber-300" />
          Create Challenge
        </Button>
      </Link>
    </motion.div>
  );
} 