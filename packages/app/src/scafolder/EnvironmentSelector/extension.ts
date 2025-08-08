import { scaffolderPlugin } from '@backstage/plugin-scaffolder';
import { createScaffolderFieldExtension } from '@backstage/plugin-scaffolder-react';
import {
  EnvironmentSelector,
  EnvironmentSelectorValidation,
} from './EnvironmentSelector';

export const EnvironmentSelectorFieldExtension = scaffolderPlugin.provide(
  createScaffolderFieldExtension({
    name: 'EnvironmentSelector',
    component: EnvironmentSelector,
    validation: EnvironmentSelectorValidation,
  }),
);
