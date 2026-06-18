import React from 'react';

const createContextValue = (featureNames = [], features = [], groups = {}) => {
  const arr = [...featureNames];
  arr.features = features;
  arr.featureNames = featureNames;
  arr.groups = groups;
  return arr;
};

export const defaultContextValue = createContextValue();

export const FeatureTogglesContext = React.createContext(defaultContextValue);
export const { Consumer, Provider } = FeatureTogglesContext;
export { createContextValue };
