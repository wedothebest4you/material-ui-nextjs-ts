'use client';

import { Controller, useFormContext } from 'react-hook-form';
import TextField, {
  type StandardTextFieldProps,
} from '@mui/material/TextField';
import { CrudActions } from '@/src/shared';

interface Props extends StandardTextFieldProps {
  name: string;
  action?: CrudActions;
}

export default function ControlledStdTextField(props: Props) {
  const {
    name,
    label,
    helperText,
    onChange: customOnChange,
    action,
    ...rest
  } = props;
  const { control } = useFormContext();
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState, formState }) => {
        const { error } = fieldState;
        const { value, onChange } = field;
        return (
          <TextField
            helperText={error ? error.message : helperText}
            error={!!error}
            onChange={(event) => {
              onChange(event);
              customOnChange?.(event);
            }}
            value={value || ''}
            label={label}
            variant="standard"
            slotProps={{
              input: {
                readOnly: action === 'view' || action === 'delete',
              },
            }}
            {...rest}
          ></TextField>
        );
      }}
    ></Controller>
  );
}
