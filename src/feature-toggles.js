import React from 'react';
import PropTypes from 'prop-types';
import { Provider, createContextValue } from './context';
import normalizeFeatures from './normalize-features';

export const FeatureToggles = ({ features = [], children }) => {
  const normalized = normalizeFeatures(features);
  const value = createContextValue(
    normalized.featureNames,
    normalized.features,
    normalized.groups
  );
  return <Provider value={value}>{children}</Provider>;
};

FeatureToggles.propTypes = {
  features: PropTypes.array
};
