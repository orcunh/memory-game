import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { useFormik } from 'formik';
import { useDispatch } from 'react-redux';

import { setUser } from '../../app/gameSlice';
import { Button, Panel, TextField, Title } from '../../components';

import { StyledWrapper, StyledContent } from './Login.styles';
import schema from './Login.scheme';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      name: '',
    },
    validationSchema: schema,
    onSubmit: ({ name }) => {
      dispatch(setUser(name.trim()));
      navigate('/');
    },
  });

  return (
    <StyledWrapper>
      <StyledContent>
        <Title>{t('login.header')}</Title>
        <form onSubmit={formik.handleSubmit}>
          <Panel>
            <TextField
              id="name"
              label={t('login.placeholder')}
              placeholder={t('login.placeholder')}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.name}
              error={formik.touched.name && formik.errors.name}
            />

            <Button type="submit" variant="primary" size="large" fluid>
              {t('login.button')}
            </Button>
          </Panel>
        </form>
      </StyledContent>
    </StyledWrapper>
  );
};
