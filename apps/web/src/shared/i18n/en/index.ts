import { app } from './app';
// import { entities } from './entities';
import { features } from './features';
import { pages } from './pages';
import { action } from './shared/action';
import { datePicker } from './shared/date-picker';
import { dateRangeFilter } from './shared/date-range-filter';
import { drawer } from './shared/drawer';
import { formInputField } from './shared/form-input-field';
import { modal } from './shared/modal';
import { pagination } from './shared/pagination';
import { scrollIndicators } from './shared/scroll-indicators';
import { table } from './shared/table';
import { validation } from './shared/validation';

export const en = {
  app,
  // entities,
  features,
  pages,
  shared: {
    action,
    datePicker,
    dateRangeFilter,
    drawer,
    formInputField,
    modal,
    pagination,
    scrollIndicators,
    table,
    validation,
  },
};
