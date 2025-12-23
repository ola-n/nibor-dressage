/**
 * Implement Gatsby's SSR (Server Side Rendering) APIs in this file.
 *
 * See: https://www.gatsbyjs.org/docs/ssr-apis/
 */

import './src/styling/normalize.css';
import './src/styling/global.css';
import './src/styling/animations.css';

import reduxWrapper from './src/state/ReduxWrapper';
export const wrapRootElement = reduxWrapper;
