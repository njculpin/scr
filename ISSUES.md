# Sunset City Racers - Issue Tickets

Copy these into GitHub Issues. Each ticket includes a title, description, affected files, and suggested label.

---

## Security

### SCR-001: Admin panel has no authentication or authorization guard
The `/admin` and `/admin/brands/[id]` pages are publicly accessible. Any user who navigates to `/admin` can approve, reject, and delete brand applications. There is no server-side session check or role check.
**Files:** `web/pages/admin/index.js`, `web/pages/admin/brands/[id].js`
**Label:** `security`

### SCR-002: API key exposed as a plain static token in all Lambda requests
The Next.js API proxy passes `DEV_KEY` / `PROD_KEY` as `X-Amz-Security-Token` on every outbound request. These are static bearer secrets with no per-user scope. If the key leaks, any caller can hit Lambda endpoints directly with full write access.
**Files:** `web/pages/api/brands.js` (and all sibling API routes)
**Label:** `security`

### SCR-003: Authorizer success policy has duplicate JSON key and wildcard resource
`success.json` contains a duplicate `"Resource"` key (first value silently discarded). The wildcard `*:*:*` means any authenticated token can invoke every endpoint across every region and account.
**File:** `api/src/functions/authorizers/success.json`
**Label:** `security`

### SCR-004: Brand submission allows unauthenticated requests with hardcoded S3 URL
`submitApplication` constructs a brand record with a hardcoded `dev.vcrimages` S3 URL and no auth check.
**File:** `web/pages/brands/create.js`
**Label:** `security`

### SCR-005: Filebase credentials stored as plaintext Lambda environment variables
`FILEBASE_KEY` and `FILEBASE_SECRET` are set as Lambda env vars in `serverless.ts`. Should use AWS Secrets Manager or SSM Parameter Store. Will be resolved as part of Filebase removal (SCR-029).
**File:** `api/serverless.ts`
**Label:** `security`

---

## Bugs

### SCR-006: `removeBrand` uses `state.parts` instead of `state.brands`
The `removeBrand` Zustand action filters `state.parts` (which doesn't exist) instead of `state.brands`. After calling it, the brands array becomes `undefined`.
**File:** `web/game/store.js` line ~938
**Label:** `bug`

### SCR-007: `removeBrand` and `removeLevel` filter callbacks don't return
Both use block body `(brand) => { brand.id !== id }` instead of expression body `(brand) => brand.id !== id`. The callback always returns `undefined`, wiping the entire array.
**File:** `web/game/store.js`
**Label:** `bug`

### SCR-008: `context/hello.js` calls itself recursively, causing infinite loop
`HelloProvider` calls `const name = HelloProvider()` inside itself. Mounting this component will stack overflow.
**File:** `web/context/hello.js`
**Label:** `bug`

### SCR-009: Admin page uses lodash function reference as React list key
`key={lastIndexOf}` passes the lodash function itself, not a unique string. Every row gets the same key, breaking React reconciliation.
**File:** `web/pages/admin/index.js`
**Label:** `bug`

### SCR-010: Secondary Color column displays primary color
The "Secondary Color" table cell renders `brand.primaryColor` instead of `brand.secondaryColor`.
**File:** `web/pages/admin/index.js`
**Label:** `bug`

### SCR-011: Pin model handler strips image prefix from GLB binary data
`pin/model/handler.ts` applies a `data:image/` regex strip to GLB files, which are not images.
**File:** `api/src/functions/pin/model/handler.ts`
**Label:** `bug`

### SCR-012: Delete handlers always report success regardless of result
`docClient.delete()` with `ReturnValues: 'ALL_OLD'` returns `{}` (not `null`) when nothing exists. The `if (!deleteRes)` check never catches missing items.
**Files:** `api/src/functions/brands/delete/handler.ts`, `api/src/functions/cars/delete/handler.ts`
**Label:** `bug`

### SCR-013: Vehicle index creates unused UUID on every "Create" click
`createCar` generates a UUID then immediately navigates to `/vehicles/create` without using it.
**File:** `web/pages/vehicles/index.js`
**Label:** `bug`

### SCR-014: Level editor passes hardcoded `id={0}` instead of URL parameter
`pages/levels/[id].js` reads `router.query.id` but passes `id={0}` to the Level component. The editor always operates on the wrong level.
**File:** `web/pages/levels/[id].js`
**Label:** `bug`

### SCR-015: Levels checkout calls `createVehicle` instead of `createLevel`
Inside the level save flow, the code calls `createVehicle()` instead of `createLevel()`. Levels are being saved as vehicle records.
**File:** `web/components/levels/checkout.js`
**Label:** `bug`

### SCR-016: Duplicate null-check on `filebaseUrl` is unreachable dead code
Lines 84-89 check `if (!filebaseUrl)` immediately after lines 79-83 already returned on the same condition.
**File:** `web/components/levels/checkout.js`
**Label:** `bug`

### SCR-018: Vehicle area calculation uses incorrect geometry formula
`getDistanceBetweenTwoVectors` is passed a midpoint instead of a proper perpendicular foot, producing wrong area values that corrupt derived vehicle stats.
**File:** `web/pages/vehicles/create.js`
**Label:** `bug`

### SCR-019: Car create schema has typo `walletAdress` (missing 'd')
Clients sending `walletAddress` pass validation but the field is silently ignored.
**File:** `api/src/functions/cars/create/schema.ts`
**Label:** `bug`

---

## Tech Debt

### SCR-022: Upgrade Lambda runtime from `nodejs14.x` (end-of-life)
AWS deprecated `nodejs14.x` in November 2023. Upgrade to at least `nodejs20.x`.
**File:** `api/serverless.ts`
**Label:** `tech-debt`

### SCR-023: Migrate from AWS SDK v2 to v3
All handlers use `require('aws-sdk')` (v2, maintenance mode). V3 modular clients are required for Node 20+ Lambda runtimes.
**Files:** All `api/src/functions/*/handler.ts`
**Label:** `tech-debt`

### SCR-024: API always returns HTTP 200 even on errors
`formatJSONResponse` always returns status 200. Error responses like `{ message: 'error' }` are indistinguishable from success by HTTP status.
**File:** `api/src/libs/api-gateway.ts`
**Label:** `tech-debt`

### SCR-025: DynamoDB `Scan` in getAll handlers has no pagination
DynamoDB returns max 1 MB per Scan. Results will be silently truncated as data grows.
**Files:** `api/src/functions/cars/getAll/handler.ts`, `api/src/functions/brands/getAll/handler.ts`
**Label:** `tech-debt`

### SCR-026: Zustand pinned to release-candidate version
`"zustand": "^4.0.0-rc.0"` should be updated to a stable release.
**File:** `web/package.json`
**Label:** `tech-debt`

### SCR-027: Next.js 12 and React 18.1 are significantly outdated
Current ecosystem is at Next.js 14/15. Many features and security patches are unavailable.
**File:** `web/package.json`
**Label:** `tech-debt`

### SCR-028: `console.log` statements throughout production code
Store actions and service functions log API responses and errors to browser console.
**Files:** `web/game/store.js`, `web/services/axios.js`
**Label:** `tech-debt`

### SCR-029: ~100 lines of commented-out code in `vehicles/create.js`
Commented-out checkout flow, unused imports, and dead code. Clean up or delete.
**File:** `web/pages/vehicles/create.js`
**Label:** `tech-debt`

### SCR-030: `context/hello.js` is an empty placeholder
`useHelloProvider` returns nothing. The file serves no purpose. Delete it.
**File:** `web/context/hello.js`
**Label:** `tech-debt`

---

## Crypto & Storage Removal (Migration Epic)

These tickets remove blockchain, NFT, IPFS/Filebase infrastructure and replace it with generic storage and standard authentication. Complete in order — later tickets depend on earlier ones.

### SCR-050: Remove Solidity contracts, Hardhat, and deployment scripts
Delete all smart contract infrastructure. This code is no longer part of the project.

**Delete:**
- `web/contracts/VehicleNFT.sol`
- `web/contracts/BrandNFT.sol`
- `web/contracts/LandNFT.sol`
- `web/contracts/data/` (all ABI and address JSON files)
- `web/scripts/deploy.js`
- `web/test/market.test.js`
- `web/hardhat.config.js`

**Remove from `web/package.json`:**
- `hardhat`, `@nomiclabs/hardhat-ethers`, `@nomiclabs/hardhat-waffle`, `@nomicfoundation/hardhat-toolbox`, `@nomiclabs/hardhat-etherscan`
- `@openzeppelin/contracts`
- `ethereum-waffle`, `chai`

**Remove from `.env.example`:**
- `PRIVATE_KEY`, `POLYSCAN_KEY`

**Label:** `tech-debt`

### SCR-051: Remove MintProvider context and all NFT minting logic
Delete the mint context and remove all references to NFT minting from components and pages.

**Delete:**
- `web/context/mint.js`

**Update:**
- `web/pages/_app.js` — remove commented-out MintProvider import
- `web/pages/brands/index.js` — remove `useMint()` calls, `minter.checkNftOwnership()`, and NFT ownership checks
- `web/pages/brands/mybrands.js` — remove `useMint()` calls and NFT ownership logic
- `web/pages/levels/index.js` — remove `useMint()` calls and `minter.mint()` references
- `web/pages/vehicles/create.js` — remove commented-out `useMint` import

**Remove from `web/package.json`:**
- `alchemy-sdk`

**Remove from `.env.example`:**
- `ALCHEMY_MAIN`, `ALCHEMY_TEST`, `NEXT_PUBLIC_ALCHEMY_MAIN`, `NEXT_PUBLIC_ALCHEMY_TEST`

**Label:** `tech-debt`

### SCR-052: Replace Web3Modal wallet auth with standard authentication
The `AuthProvider` currently uses ethers.js + Web3Modal for wallet-based authentication (connecting a crypto wallet, detecting Polygon chain ID 137/80001). Replace with a standard authentication system (e.g., email/password, OAuth, or session-based auth).

**Rewrite:**
- `web/context/auth.js` — remove ethers.js, Web3Modal, chain detection, `accountsChanged`/`chainChanged` listeners. Replace with standard auth provider.

**Update all consumers:**
- `web/components/navbar.js` — remove wallet connect button / address display
- Any page importing `useAuth()` — adapt to new auth shape

**Remove from `web/package.json`:**
- `ethers`, `web3modal`

**Label:** `tech-debt`

### SCR-053: Remove Winter Checkout iframe integration
Delete all credit-card-via-NFT checkout flow using Winter (usewinter.com). This includes the iframe injection, the `window.addEventListener('message')` handlers, and the checkout URL construction.

**Update:**
- `web/components/vehicles/checkout.js` — remove entire `if (method == 'credit')` block (lines ~136-167), remove Winter `window.message` event listener (lines ~171-195), remove iframe DOM manipulation
- `web/components/levels/checkout.js` — same removal pattern
- `web/components/vehicles/checkout-form.js` — remove `<iframe id="winter-checkout" />`, remove Winter close script, remove MATIC/credit payment method selection
- `web/components/levels/checkout-form.js` — same removal pattern

**Label:** `tech-debt`

### SCR-054: Remove Filebase/IPFS pinning from API backend
Delete all Filebase S3 client code and the `pin/` Lambda function group. The IPFS pinning layer is being replaced by direct S3 storage.

**Delete:**
- `api/src/functions/pin/image/` (entire directory)
- `api/src/functions/pin/meta/` (entire directory)
- `api/src/functions/pin/model/` (entire directory)

**Update:**
- `api/src/functions/index.ts` — remove `pinImageToIpfs`, `pinMetaToIpfs`, `pinModelToIpfs` exports
- `api/serverless.ts` — remove `FILEBASE_KEY` and `FILEBASE_SECRET` environment variables

**Remove from `api/package.json`:**
- `@filebase/client`
- `@pinata/sdk`

**Remove from `.env`/`.env.example`:**
- `FILEBASE_KEY`, `FILEBASE_SECRET`

**Label:** `tech-debt`

### SCR-055: Remove IPFS pin proxy routes from Next.js API layer
Delete the frontend API routes that proxy to the now-removed backend pin endpoints.

**Delete:**
- `web/pages/api/pin/image.js`
- `web/pages/api/pin/model.js`
- `web/pages/api/pin/meta.js`

**Label:** `tech-debt`

### SCR-056: Rewrite vehicle save flow to use S3 storage only
The vehicle checkout component currently runs a dual pipeline: IPFS pin (Filebase) + S3 upload, then mints an NFT. Rewrite to save directly to S3 and persist the vehicle record to the backend via the existing CRUD API.

**Rewrite:**
- `web/components/vehicles/checkout.js` — remove all `pinImage()`, `pinModel()`, `pinMeta()` calls. Remove `ipfs://` URL construction. Remove `minter.mint()` call. Keep S3 upload flow (`uploadImage`, `uploadModel`, `uploadMeta`). Call `createVehicle()` with S3 URLs only. Remove `image_ipfs`, `model_ipfs`, `meta_ipfs` fields from the vehicle record.
- `web/services/axios.js` — remove `pinImage()`, `pinModel()`, `pinMeta()` functions. Remove `ipfs://` URL references. Keep `uploadImage()`, `uploadModel()`, `uploadMeta()`, `createVehicle()`, `updateVehicle()`, `getVehicle()`.

**Label:** `tech-debt`

### SCR-057: Rewrite level save flow to use S3 storage only
Same as SCR-056 but for the level/land editor checkout flow.

**Rewrite:**
- `web/components/levels/checkout.js` — remove all IPFS pin calls, `ipfs://` URLs, minter references. Keep S3 uploads and `createLevel()` API call. Remove `image_ipfs`, `model_ipfs`, `meta_ipfs` fields.

**Label:** `tech-debt`

### SCR-058: Remove `token_id` and IPFS fields from data model and API schemas
The car, level, and brand data models carry blockchain-specific fields (`token_id`, `image_ipfs`, `model_ipfs`, `meta_ipfs`) that are no longer needed.

**Update API schemas:**
- `api/src/functions/cars/create/schema.ts` — remove `token_id`, `image_ipfs`, `model_ipfs`, `meta_ipfs`, `walletAdress` fields
- `api/src/functions/cars/update/schema.ts` — same
- `api/src/functions/levels/create/schema.ts` — same
- `api/src/functions/levels/update/schema.ts` — same
- `api/src/functions/brands/create/schema.ts` — remove blockchain-related fields if present

**Update API handlers:**
- `api/src/functions/cars/getByImageHash/` — this endpoint looks up vehicles by IPFS image hash. Either repurpose for S3 image lookup or delete entirely.

**Update frontend:**
- Remove `token_id`, `image_ipfs`, `model_ipfs`, `meta_ipfs` from all vehicle/level objects in `web/services/axios.js`, `web/components/vehicles/checkout.js`, `web/components/levels/checkout.js`
- `web/pages/api/vehicles/getVehicleByTokenUri.js` — delete or rename to generic image lookup

**Label:** `tech-debt`

### SCR-059: Remove `VCR_TOKEN_TABLE` DynamoDB table
The token table was used for blockchain token tracking. It is no longer needed.

**Update:**
- `api/serverless.ts` — remove `VCR_TOKEN_TABLE` environment variable and IAM resource ARN
- `api/src/resources/dynamodb.ts` — remove the token table definition

**Label:** `tech-debt`

### SCR-060: Remove Ramp Network integration from navbar
The navbar contains a Ramp Network widget (`defaultAsset: 'MATIC_MATIC'`) for buying MATIC with fiat. Remove it.

**Update:**
- `web/components/navbar.js` — remove Ramp Network import and widget

**Remove from `web/package.json`:**
- `@ramp-network/ramp-instant-sdk` (if present)

**Label:** `tech-debt`

### SCR-061: Clean up environment variables and `.env.example` files
After completing all removal tickets, audit and clean up environment variable references.

**API `.env.example` — remove:**
- `FILEBASE_KEY`, `FILEBASE_SECRET`

**Web `.env.example` — remove:**
- `PRIVATE_KEY`, `POLYSCAN_KEY`
- `ALCHEMY_MAIN`, `ALCHEMY_TEST`
- `NEXT_PUBLIC_ALCHEMY_MAIN`, `NEXT_PUBLIC_ALCHEMY_TEST`

**Verify remaining variables are documented and necessary.**

**Label:** `tech-debt`

### SCR-062: Audit and remove dead `ipfs://` and blockchain URL references
After all removal tickets are complete, search the entire codebase for any remaining references to:
- `ipfs://`
- `filebase.com`
- `sunsetcityracers.com` (NFT external_url references)
- `polygon`, `matic`, `mumbai`, `0x` contract addresses
- `tokenId`, `tokenURI`, `token_id`
- `mint`, `minter`, `NFT`, `ERC721`
- `winter-checkout`, `usewinter.com`
- `alchemy`

Remove or update all remaining references found.

**Label:** `tech-debt`

---

## Enhancements

### SCR-033: Vehicle save flow is disabled
The checkout component and save logic in `vehicles/create.js` are commented out. The vehicle creator is currently read-only with no way to persist a vehicle.
**File:** `web/pages/vehicles/create.js`
**Label:** `enhancement`

### SCR-034: Vehicle stats are never persisted
`saveConfiguration()` computes speed, handling, acceleration, mass, brake, and power from 3D geometry, but the useEffect that calls it is commented out. Vehicles are saved with zero stats.
**File:** `web/pages/vehicles/create.js`
**Label:** `enhancement`

### SCR-035: Racing game engine does not exist yet
No racing game loop, physics simulation for actual racing, multiplayer infrastructure, matchmaking, or lap timing exists in the codebase.
**Label:** `enhancement`

---

## DevOps

### SCR-036: No CI/CD pipeline
No `.github/workflows/` or CI configuration exists. Deployments are entirely manual. No automated lint, build, or test gates on PRs.
**Label:** `devops`

### SCR-037: API test script is a stub that always fails
`"test": "echo \"Error: no test specified\" && exit 1"` — running `npm test` always exits 1.
**File:** `api/package.json`
**Label:** `devops`

### SCR-038: S3 bucket resources missing from CloudFormation
`s3.ts` defines `BucketPolicy` resources but no `AWS::S3::Bucket` definitions. Buckets must be created manually or deployment fails.
**File:** `api/src/resources/s3.ts`
**Label:** `devops`

### SCR-039: Cognito User Pool provisioned but never used
`cognito.ts` defines a user pool that no Lambda, API Gateway, or frontend code references. Appears to be an abandoned auth approach.
**File:** `api/src/resources/cognito.ts`
**Label:** `devops`

---

## Documentation

### SCR-040: Docs site contains template placeholder pages
`docs/src/pages/docs/examples/` has 17 template pages from the Markdoc starter (time travel, neuralink, etc.) served publicly.
**File:** `docs/src/pages/docs/examples/`
**Label:** `docs`

### SCR-041: Roadmap dates are stale (2022-2023)
Public roadmap shows Q4 2022 through Q4 2023 milestones. Most items unchecked. No updated timeline.
**File:** `docs/src/pages/docs/roadmap.md`
**Label:** `docs`
