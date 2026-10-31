import ResearchLoading from '@/components/research-loading';
import { researchPublic } from '@/lib/feature-flags';

export default function Loading() {
  return researchPublic ? <ResearchLoading /> : null;
}
