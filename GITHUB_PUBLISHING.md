# Publishing Webspace

Edit the corresponding folder in worlds/ or labs/ on Webspace. Use WORLD_MANIFEST.json for entry paths. Keep the launcher and shared/world-nav.js synchronized. Run `node tools/check-atlas.mjs`, serve the root over HTTP and check the routes in a browser before publishing.

The existing Elisium repository serves the historical mirror. Its root and webspace/ are separate deployments of different editions. A Webspace commit does not certify a public deployment. Preserve the existing Elisium URL. Clean organization-level paths are pending separate hosting work.

Publish reviewed runtime dependencies only. Preserve relative paths, licenses and attribution. Exclude research material and private data. Verify anonymous access, assets, portal return trips and fallback behavior at the destination. Record the source SHA in the publishing repository.

See [the import record](PUBLICATION_STATUS.md).
