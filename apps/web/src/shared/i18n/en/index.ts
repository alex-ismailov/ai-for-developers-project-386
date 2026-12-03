import { app } from './app';
// import { entities } from './entities';
import { features } from './features';
import { pages } from './pages';
import { action } from './shared/action';
import { datePicker } from './shared/date-picker';
import { dateRangeFilter } from './shared/date-range-filter';
import { formInputField } from './shared/form-input-field';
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
    formInputField,
    table,
    validation,
  },
};
