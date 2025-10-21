"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const core = tslib_1.__importStar(require("@actions/core"));
const run_js_1 = require("./run.js");
global.navigator = {
    userAgent: 'node.js',
};
(0, run_js_1.run)().catch(e => {
    core.setFailed(e.message || e);
});
