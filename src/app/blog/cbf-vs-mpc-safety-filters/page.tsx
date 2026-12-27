import { Metadata } from 'next';
import CbfVsMpcVideoPost from '@/components/blog/CbfVsMpcVideoPost';

export const metadata: Metadata = {
  title: 'Deriving Robotic Safety Filters from First Principles — CBF-QP vs. MPC',
  description:
    'A 9-minute 3Blue1Brown-style visual derivation of Control Barrier Functions (CBF-QP) and Model Predictive Safety Filters (MPSF) on robotic manipulators — from velocity half-spaces and KKT orthogonal projection to boundary deadlocks, off-manifold drift, and receding-horizon trade-offs.',
};

export default function CbfVsMpcSafetyFiltersPage() {
  return <CbfVsMpcVideoPost />;
}
