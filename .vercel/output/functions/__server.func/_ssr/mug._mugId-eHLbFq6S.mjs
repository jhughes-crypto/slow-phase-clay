import { i as getMug } from "./mugs-C_CzEnyV.mjs";
import { A as notFound, f as lazyRouteComponent, p as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mug._mugId-eHLbFq6S.js
var $$splitComponentImporter = () => import("./mug._mugId-DuvCx94r.mjs");
var Route = createFileRoute("/mug/$mugId")({
	loader: ({ params }) => {
		const mug = getMug(params.mugId);
		if (!mug) throw notFound();
		return mug;
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
