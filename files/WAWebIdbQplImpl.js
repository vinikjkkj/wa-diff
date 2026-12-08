__d(
  "WAWebIdbQplImpl",
  ["QPLFlow", "WAWeb-dexie", "WAWebIdbQpl", "WAWebPageLoadLogging", "qpl"],
  function (t, n, r, o, a, i, l) {
    var e = 6e4;
    function s() {
      o("WAWebIdbQpl").setImpl(u);
    }
    function u(t) {
      var n = t.dbAlias,
        a = t.operationType,
        i = t.stores;
      return o("QPLFlow").startQPLFlow(r("qpl")._(891424069, "3817"), {
        annotations: {
          bool: {
            isNested: r("WAWeb-dexie").currentTransaction != null,
            isPageLoading: !o("WAWebPageLoadLogging").wasPageLoadQplLogged(),
          },
          string: { dbAlias: n, operationType: a },
          string_array: { stores: i },
        },
        timeoutInMs: e,
      });
    }
    l.setIdbQplImpl = s;
  },
  98,
);
