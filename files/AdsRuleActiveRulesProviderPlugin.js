__d(
  "AdsRuleActiveRulesProviderPlugin",
  [
    "AdsRuleActiveRulesDataManager",
    "AdsRuleRuleBatchLoadAction",
    "LoadObject",
    "LoadObjectMap",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return [e.accountID, e.objectIDs.join(",")].join(":");
    }
    function s(e) {
      var t = new Map();
      (e.forEach(function (e) {
        t.set(e.id, e);
      }),
        r("AdsRuleRuleBatchLoadAction").dispatch(
          { rules: t },
          {
            line: "47",
            module: "AdsRuleActiveRulesProviderPlugin.js",
            moduleID: i.id,
          },
        ));
    }
    var u = {
        initialState: function (n) {
          return r("LoadObjectMap").createKeyed(function (e) {
            e.forEach(function (e) {
              (r("promiseDone")(
                r("AdsRuleActiveRulesDataManager").getActiveRulesForAdObjects(
                  e.accountID,
                  e.objectIDs,
                ),
                function (t) {
                  s(t.data);
                  var o = t.data.map(function (e) {
                    return e.id;
                  });
                  n(function (t) {
                    return t.set(
                      e,
                      r("LoadObject").withValue(
                        { data: o },
                        { creatorModuleID: i.id },
                      ),
                    );
                  });
                },
                function (t) {
                  n(function (n) {
                    return n.set(
                      e,
                      r("LoadObject").withError(t, { creatorModuleID: i.id }),
                    );
                  });
                },
              ),
                n(function (t) {
                  return t.set(
                    e,
                    r("LoadObject").loading({ creatorModuleID: i.id }),
                  );
                }));
            });
          }, e);
        },
      },
      c = u;
    l.default = c;
  },
  98,
);
