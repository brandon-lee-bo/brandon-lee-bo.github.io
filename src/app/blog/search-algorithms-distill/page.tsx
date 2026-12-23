import { Metadata } from 'next';
import SearchAlgorithmsDistill from '@/components/blog/SearchAlgorithmsDistill';

export const metadata: Metadata = {
  title: 'A Visual Guide to Search in Neural Combinatorial Optimization',
  description:
    'From static policy decoding to adaptive tree search — interactive visual explanations of Beam Search, Monte Carlo Tree Search (UCT/PUCT), and Simulation-Guided Beam Search (SGBS), plus a live 10-city TSP playground.',
};

export default function SearchAlgorithmsDistillPage() {
  return <SearchAlgorithmsDistill />;
}
