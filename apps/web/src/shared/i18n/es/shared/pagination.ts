import type { pagination as paginationEn } from '../../en/shared/pagination';

export const pagination = {
  ui: {
    pageStatus: 'Página {current} de {total}',
    previous: 'Página anterior',
    next: 'Página siguiente',
  },
} satisfies typeof paginationEn;
