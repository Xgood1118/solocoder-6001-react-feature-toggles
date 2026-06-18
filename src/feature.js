import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { Consumer } from './context';

const noop = () => null;

const checkGroupActive = (group, featureNames, groups) => {
  if (!group) return true;
  const groupNames = Array.isArray(group) ? group : [group];
  return groupNames.every(g => {
    const members = groups[g] || [];
    return members.some(name => featureNames.includes(name));
  });
};

const checkNameActive = (name, featureNames) => {
  if (!name) return true;
  return featureNames.includes(name);
};

const isFeatureActive = ({ name, group, featureNames, groups }) => {
  if (!name && !group) return false;
  return checkNameActive(name, featureNames) && checkGroupActive(group, featureNames, groups);
};

const FeatureInner = ({
  activeComponent,
  children,
  inactiveComponent = noop,
  name,
  group,
  onActiveChange,
  featureNames,
  features,
  groups
}) => {
  const isActive = isFeatureActive({ name, group, featureNames, groups });
  const wasActiveRef = useRef(null);

  useEffect(() => {
    if (wasActiveRef.current !== null && wasActiveRef.current !== isActive) {
      if (typeof onActiveChange === 'function') {
        const snapshot = [...features];
        onActiveChange(isActive, { features: snapshot });
      }
    }
    wasActiveRef.current = isActive;
  }, [isActive, onActiveChange, features]);

  const Active = activeComponent;
  const Inactive = inactiveComponent;

  if (Active) {
    return isActive ? <Active /> : <Inactive />;
  }

  if (typeof children === 'function') {
    return children({ features: featureNames });
  }

  return isActive ? children : <Inactive />;
};

export const Feature = ({
  activeComponent,
  children,
  inactiveComponent = noop,
  name,
  group,
  onActiveChange
}) => (
  <Consumer>
    {contextValue => {
      const featureNames = Array.isArray(contextValue) ? contextValue : [];
      const features = contextValue.features || featureNames;
      const groups = contextValue.groups || {};
      return (
        <FeatureInner
          activeComponent={activeComponent}
          children={children}
          inactiveComponent={inactiveComponent}
          name={name}
          group={group}
          onActiveChange={onActiveChange}
          featureNames={featureNames}
          features={features}
          groups={groups}
        />
      );
    }}
  </Consumer>
);

Feature.propTypes = {
  activeComponent: PropTypes.func,
  children: PropTypes.oneOfType([PropTypes.func, PropTypes.node]),
  inactiveComponent: PropTypes.func,
  name: PropTypes.string,
  group: PropTypes.oneOfType([PropTypes.string, PropTypes.arrayOf(PropTypes.string)]),
  onActiveChange: PropTypes.func
};
