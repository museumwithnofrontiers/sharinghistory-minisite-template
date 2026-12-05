import { sharinghistoryMinisiteConfig } from '@museumwnf/viewer-layout/minisite'
import exhibition from './minisite.json'

// The whole declaration of this website: one of Sharing History's exhibitions, a website of its own. Its
// pages, frame, menu and languages are its family's (`sharinghistoryMinisiteConfig`,
// @museumwnf/viewer-layout/minisite). What is this site's own is minisite.json
// (its family and its partners' logos), its theme (theme/tokens.css) and its
// pictures (theme/assets/legacy/, SOURCES.json names where each was taken
// from). The menu's Historical Profiles come from the data package.

// The pictures of the frame, as Vite builds and fingerprints them; the pages
// name a file by its path under theme/assets/.
const chrome = import.meta.glob('../theme/assets/**/*.{jpg,jpeg,png,gif,svg}', {
  eager: true, query: '?url', import: 'default',
})

export default sharinghistoryMinisiteConfig({
  // The dataset package this website renders. Must match the alias in
  // vite.config.js and the dependency in package.json.
  datasetPackage: '@museumwnf/__DATASET__-data',

  // The name for a package that predates `manifest.site`.
  siteName: '__SITE_NAME__',

  // The GitHub Pages address of this repository, no trailing slash.
  origin: 'https://museumwithnofrontiers.github.io/__DATASET__',

  exhibition,
  chrome,
})
