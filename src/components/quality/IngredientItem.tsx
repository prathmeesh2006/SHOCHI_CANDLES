'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import { cn } from '@/lib/utils/cn';

interface IngredientItemProps {
  icon: string;
  title: string;
  desc: string;
}

export function IngredientItem({ icon, title, desc }: IngredientItemProps) {
  return (
    <GlassCard hover className="p-8 text-center">
      <motion.span
        className="text-4xl mb-4 block"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
      >
        {icon}
      </motion.span>
      <h3 className="font-serif text-xl font-medium text-charcoal mb-2">{title}</h3>
      <p className="text-cream/90 text-sm leading-relaxed">{desc}</p>
    </GlassCard>
  );
}