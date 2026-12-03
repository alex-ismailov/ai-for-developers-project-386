export type PaginationItemType = { type: 'page'; page: number } | { type: 'ellipsis'; key: 'start' | 'end' };

export type PaginationBuildTokenType = number | 'start-ellipsis' | 'end-ellipsis';
