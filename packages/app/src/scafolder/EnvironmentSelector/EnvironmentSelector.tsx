//packages/app/src/scaffolder/ValidateKebabCase/ValidateKebabCaseExtension.tsx
import { FieldExtensionComponentProps } from '@backstage/plugin-scaffolder-react';
import type { FieldValidation } from '@rjsf/utils';
import FormControl from '@material-ui/core/FormControl';
import {
  Checkbox,
  FormControlLabel,
  FormGroup,
  FormLabel,
  TextField,
} from '@material-ui/core';
import { useEffect, useState } from 'react';
/*
 This is the actual component that will get rendered in the form
*/

export interface FormData {
  environments: string[];
  clusterNames: { [key in FormData['environments'][number]]: string };
}

export const EnvironmentSelector = ({
  onChange,
  rawErrors,
  required,
  formData,
  schema,
}: FieldExtensionComponentProps<FormData>) => {
  console.log('EnvironmentSelector Schema: ', { schema, formData });
  const [data, setData] = useState<FormData>({
    environments: formData?.environments || [],
    clusterNames: formData?.clusterNames || {},
  });
  const handleEnvironmentSelection = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const value = event.target.value;
    if (data.environments.includes(value)) {
      setData(prev => ({
        ...prev,
        environments: prev.environments.filter(env => env !== value),
      }));
    } else {
      setData(prev => ({
        ...prev,
        environments: [...prev.environments, value],
      }));
    }
  };
  useEffect(() => {
    onChange(data);
  }, [data]);
  return (
    <FormControl
      component="fieldset"
      margin="normal"
      required={required}
      error={rawErrors?.length > 0 && !formData}
    >
      <FormLabel component="legend">{schema.title}</FormLabel>
      <FormGroup aria-label="position" row>
        {(
          schema?.enviornmentOptions?.filter(
            (env: string): env is string => typeof env === 'string',
          ) ?? []
        ).map((env: string) => (
          <FormControlLabel
            key={env}
            value={env}
            control={
              <Checkbox
                onChange={handleEnvironmentSelection}
                checked={data.environments.includes(env)}
              />
            }
            label={env}
            labelPlacement="end"
          />
        ))}
      </FormGroup>
      {data.environments.map(env => (
        <TextField
          id="outlined-basic"
          InputLabelProps={{ title: `Enter ${env} Cluster Name` }}
          required
          label={`Enter ${env} Clsuter Name`}
          value={data.clusterNames?.[env] ?? ''}
          onChange={e => {
            setData(prev => ({
              ...prev,
              clusterNames: {
                ...prev.clusterNames,
                [env]: e.target.value,
              },
            }));
          }}
          variant="outlined"
        />
      ))}
    </FormControl>
  );
};

export const EnvironmentSelectorValidation = (
  value: FormData,
  validation: FieldValidation,
) => {
  if (!value.environments || value.environments.length === 0) {
    validation.addError('At least one environment must be selected.');
  }

  value.environments.forEach(env => {
    if (!value.clusterNames[env] || value.clusterNames[env].trim() === '') {
      validation.addError(`Cluster name for ${env} is required.`);
    }
  });
};
