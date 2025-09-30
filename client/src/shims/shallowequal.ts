// Shim to provide a default export for the CommonJS 'shallowequal' package
// Some ESM builds expect `export default`, while the package exports `module.exports = fn`.
// This wrapper normalizes the export shape for Vite/ESM.
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import * as cjs from "shallowequal";

const shallowEqual: any = (cjs as any).default ?? (cjs as any);
export default shallowEqual as (objA: any, objB: any) => boolean;


