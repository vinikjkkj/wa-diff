__d(
  "WAWebMainThreadAnrStats",
  [],
  function (t, n, r, o, a, i) {
    var e = 0,
      l = 0,
      s = null,
      u = null;
    function c(t, n) {
      (e++, (l = Math.max(l, Math.round(t))), s != null || (s = n));
    }
    function d(e) {
      u = e;
    }
    function m() {
      return {
        int: {
          anr_count_since_load: e,
          anr_max_ms_since_load: l,
          page_age_ms: Math.round(self.performance.now()),
        },
        string: babelHelpers.extends(
          { anr_first_load_age: s != null ? s : "none" },
          u != null ? { wa_web_rsrc_shared_dictionary_state: u } : null,
        ),
      };
    }
    ((i.recordAnrSinceLoad = c),
      (i.recordSharedDictionaryState = d),
      (i.getMainThreadAnrAnnotations = m));
  },
  66,
);
