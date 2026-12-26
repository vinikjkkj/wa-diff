__d(
  "AdsMgmtAdAccountUserSettingsProviderPlugin",
  [
    "invariant",
    "AdsGraphAPI",
    "AdsMgmtAdAccountUserSettingsFields",
    "AdsPECreateSettingsDataManager",
    "GraphAPIFieldUtils",
    "LoadObjectMap",
    "promiseDone",
    "promiseLoadObjectsFromKeys",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = {};
    function u(t) {
      var n = t.accountID,
        a = t.fieldSet;
      r("AdsMgmtAdAccountUserSettingsFields")[a] != null || s(0, 14701, a);
      var l = {
        fields: [
          o("GraphAPIFieldUtils").getFieldWithSubfields(
            "user_settings",
            r("AdsMgmtAdAccountUserSettingsFields")[a],
          ),
        ],
      };
      return o("AdsGraphAPI")
        .get(i.id)
        .adaccount(n)
        .get(l)
        .then(function (t) {
          var r = t.user_settings;
          return r
            ? ((r.__field_set = a), r)
            : (e[n] ||
                ((e[n] = !0),
                o("AdsPECreateSettingsDataManager").createUserSettings(n)),
              { __field_set: void 0 });
        });
    }
    var c = {
        initialState: function (t) {
          return r("LoadObjectMap").createKeyed(
            function (e) {
              (t(function (t) {
                return t.setLoading(e);
              }),
                r("promiseDone")(
                  r("promiseLoadObjectsFromKeys")(e, u).then(function (e) {
                    t(function (t) {
                      return t.merge(e);
                    });
                  }),
                ));
            },
            function (e) {
              return e.accountID + ":" + e.fieldSet;
            },
          );
        },
      },
      d = c;
    l.default = d;
  },
  98,
);
