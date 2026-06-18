const normalizeFeatures = inputFeatures => {
  const seen = new Set();
  const features = [];
  const groups = {};

  if (!Array.isArray(inputFeatures)) {
    return { features: [], featureNames: [], groups: {} };
  }

  for (const item of inputFeatures) {
    let feature;

    if (typeof item === 'string') {
      feature = { name: item, isActive: true };
    } else if (item && typeof item === 'object' && typeof item.name === 'string') {
      feature = {
        name: item.name,
        isActive: item.isActive !== false,
        ...(item.group !== undefined ? { group: item.group } : {})
      };
    } else {
      continue;
    }

    if (seen.has(feature.name)) {
      if (typeof console !== 'undefined' && typeof console.warn === 'function') {
        console.warn(
          `[react-feature-toggles] Duplicate feature name "${feature.name}" encountered. Using the first occurrence and ignoring subsequent duplicates.`
        );
      }
      continue;
    }

    seen.add(feature.name);
    features.push(feature);

    if (feature.group) {
      const groupNames = Array.isArray(feature.group) ? feature.group : [feature.group];
      for (const g of groupNames) {
        if (!groups[g]) {
          groups[g] = [];
        }
        groups[g].push(feature.name);
      }
    }
  }

  const featureNames = features.filter(f => f.isActive).map(f => f.name);

  return { features, featureNames, groups };
};

export default normalizeFeatures;
