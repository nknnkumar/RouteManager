const { StartFunc: StartFuncFromRouteUse } = require("./RouteUse/entryFile");

const StartFunc = () => {
    StartFuncFromRouteUse();
};

module.exports = { StartFunc };