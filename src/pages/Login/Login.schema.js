import * as Yup from 'yup';
import i18n from 'i18next';

const schema = () =>
  Yup.object({
    name: Yup.string()
      .trim()
      .required(i18n.t('errors.required'))
      .min(2, i18n.t('errors.minChar', { min: 2 }))
      .max(20, i18n.t('errors.maxChar', { max: 20 })),
  });

export default schema;
