import { range } from '../../lib/guards';
import type { PaginationBuildTokenType, PaginationItemType } from './types';

const buildInclusiveRange = (from: number, to: number): number[] => (from > to ? [] : range(from, to + 1));

export const buildPaginationData = (
  page: number,
  count: number,
  siblingCount: number,
  boundaryCount: number
): PaginationItemType[] => {
  if (count <= 0) {
    return [];
  }

  const startPagesEnd = Math.min(boundaryCount, count);
  const startPages = buildInclusiveRange(1, startPagesEnd);

  const lastBoundaryStart = count - boundaryCount + 1;
  const firstAfterStartSegment = boundaryCount + 1;
  const endPagesStart = Math.max(lastBoundaryStart, firstAfterStartSegment);
  const endPages = buildInclusiveRange(endPagesStart, count);

  const siblingWindowMaxStart = count - boundaryCount - siblingCount * 2 - 1;
  const siblingsStartCandidate = Math.min(page - siblingCount, siblingWindowMaxStart);
  const siblingsStart = Math.max(siblingsStartCandidate, boundaryCount + 2);

  const siblingWindowMinEnd = boundaryCount + siblingCount * 2 + 2;
  const siblingsEndCandidate = Math.max(page + siblingCount, siblingWindowMinEnd);
  const siblingsEnd = Math.min(siblingsEndCandidate, count - boundaryCount - 1);

  const getStartGap = (): (number | 'start-ellipsis')[] => {
    if (siblingsStart > boundaryCount + 2) return ['start-ellipsis'];
    if (boundaryCount + 1 < count - boundaryCount) return [boundaryCount + 1];
    return [];
  };

  const getEndGap = (): (number | 'end-ellipsis')[] => {
    if (siblingsEnd < count - boundaryCount - 1) return ['end-ellipsis'];
    if (count - boundaryCount > boundaryCount) return [count - boundaryCount];
    return [];
  };

  const rawStartGap = getStartGap();
  const rawEndGap = getEndGap();

  const siblingsRange = buildInclusiveRange(siblingsStart, siblingsEnd);

  const itemList: PaginationBuildTokenType[] = [
    ...startPages,
    ...rawStartGap,
    ...siblingsRange,
    ...rawEndGap,
    ...endPages,
  ];

  const toItem = (token: PaginationBuildTokenType): PaginationItemType => {
    if (typeof token === 'number') return { type: 'page', page: token };
    if (token === 'start-ellipsis') return { type: 'ellipsis', key: 'start' };
    return { type: 'ellipsis', key: 'end' };
  };

  return itemList.map(toItem);
};
