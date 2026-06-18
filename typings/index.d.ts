declare module '@paralleldrive/react-feature-toggles' {
  import {
    ComponentClass,
    SFC,
    StatelessComponent,
    Provider,
    Consumer,
    ReactNode
  } from 'react';

  interface FeatureConfig {
    name: string;
    isActive?: boolean;
    group?: string | string[];
  }

  interface FeatureSnapshot {
    features: FeatureConfig[];
  }

  type FeatureNames = ReadonlyArray<string>;
  type Component = ComponentClass | SFC<any> | StatelessComponent;

  interface FeatureNamesArray extends Array<string> {
    features: FeatureConfig[];
    featureNames: string[];
    groups: { [groupName: string]: string[] };
  }

  export function Feature(props: {
    children: (args: { features: FeatureNames }) => JSX.Element;
  }): JSX.Element;

  export function Feature(props: {
    children?: ReactNode;
    inactiveComponent?: Component;
    activeComponent?: Component;
    name?: string;
    group?: string | string[];
    onActiveChange?: (isActive: boolean, snapshot: FeatureSnapshot) => void;
  }): JSX.Element;

  export function FeatureToggles(props: {
    readonly features?: ReadonlyArray<string | FeatureConfig>;
    readonly children: JSX.Element;
  }): JSX.Element;

  export function configureFeature(
    inactiveComponent: Component
  ): (name: string) => (activeComponent: Component) => Component;

  export interface FeatureTogglesContext<T> {
    Provider: Provider<T>;
    Consumer: Consumer<T>;
    displayName?: string;
  }

  export function withFeatures(component: Component): any;

  export function useFeatures(): FeatureNamesArray;

  export function normalizeFeatures(
    inputFeatures: ReadonlyArray<string | FeatureConfig>
  ): {
    features: FeatureConfig[];
    featureNames: string[];
    groups: { [groupName: string]: string[] };
  };
}
