type BasePojoType = {
  entity: string;
  [index: string]:
    | {
        label?: string;
        required?: true;
        length?: number;
        requiredText?: string;
        lengthText?: string;
        helpText?: string;
      }
    | string;
};

const basePojo = {
  entity: 'Organisation',
  name: {
    label: 'Name',
    required: true,
    length: 30,
  },
  code: {
    label: 'Code',
    length: 15,
  },
  _v: {
    requiredText: 'Version is required',
  },
  createdAt: {
    requiredText: 'Created at is required',
  },
  updatedAt: {
    requiredText: 'Updated at is required',
  },
} satisfies BasePojoType;

type RequiredText<T> = {
  [P in keyof T]: T[P] extends { requiredText: infer text }
    ? T[P]
    : T[P] extends { required: true }
      ? T[P] extends { label: infer label }
        ? T[P] & { requiredText: `${string & label} is required` }
        : T[P]
      : T[P];
};

type MaxLengthText<T> = {
  [P in keyof T]: T[P] extends { maxLengthText: infer text }
    ? T[P]
    : T[P] extends { length: infer length }
      ? T[P] & { maxLengthText: `exceeds ${string & length} characters` }
      : T[P];
};

type CollAndViewProps<T> = T extends {
  entity: string;
}
  ? T & { collection: string; view: string }
  : T;

function getAugmentedPojo<T extends { [index: string]: unknown }>(pojo: T) {
  const augmentedPojo = { ...pojo };
  let moreProps: PropertyDescriptorMap = {};
  for (const [key, value] of Object.entries(pojo)) {
    if (key === 'entity' && typeof value === 'string') {
      moreProps = {
        collection: {
          get() {
            return `${value.toLowerCase()}s`;
          },
        },
        view: {
          get() {
            return `${value.toLowerCase()}sv`;
          },
        },
      };
    }
    if (value !== null && typeof value === 'object') {
      if (
        'required' in value &&
        !('requiredText' in value) &&
        'label' in value
      ) {
        const requiredTextProp: PropertyDescriptor & ThisType<typeof value> = {
          get() {
            return `${this.label} is required`;
          },
        };
        moreProps = { ...moreProps, ...{ requiredTextProp } };
      }
    }
  }
  Object.defineProperties(augmentedPojo, moreProps);
  return augmentedPojo as CollAndViewProps<T> &
    RequiredText<T> &
    MaxLengthText<T>;
}

const augmentedPojo = getAugmentedPojo(basePojo);

export { augmentedPojo as pojo };
