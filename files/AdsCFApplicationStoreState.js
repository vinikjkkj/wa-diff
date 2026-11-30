__d(
  "AdsCFApplicationStoreState",
  ["AdsCFConstants", "emptyFunction", "immutable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
      function t() {
        return e.apply(this, arguments) || this;
      }
      return (babelHelpers.inheritsLoose(t, e), t);
    })(
      r("immutable").Record({
        closeCreation: r("emptyFunction"),
        creationExperienceMode: "stepper-creation",
        currentMode: o("AdsCFConstants").CreateMode.CREATE_NEW_CAMPAIGN_GROUP,
        dataState: o("AdsCFConstants").DataStates.IN_PROGRESS,
        entryPointReference: null,
        externalCreationSource: null,
        isCFActive: !1,
        isLoading: !0,
        uri: null,
      }),
    );
    l.default = e;
  },
  98,
);
