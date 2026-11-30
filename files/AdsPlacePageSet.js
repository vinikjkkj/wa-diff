__d(
  "AdsPlacePageSet",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
      ancestor_id: void 0,
      creation_time: void 0,
      id: void 0,
      label: void 0,
      metadata: void 0,
      name: void 0,
      pages_count: 0,
      pages_selection: void 0,
      parent_page: void 0,
      state: void 0,
      targeted_area_type: void 0,
      time_label: void 0,
    };
    function l(t) {
      var n = babelHelpers.extends({}, e, t),
        r = n.ancestor_id,
        o = n.creation_time,
        a = n.id,
        i = n.label,
        l = n.metadata,
        s = n.name,
        u = n.pages_count,
        c = n.pages_selection,
        d = n.parent_page,
        m = n.state,
        p = n.targeted_area_type,
        _ = n.time_label;
      return {
        ancestor_id: r,
        creation_time: o,
        id: a,
        label: i,
        metadata: l,
        name: s,
        pages_count: u,
        pages_selection: c,
        parent_page: d,
        state: m,
        targeted_area_type: p,
        time_label: _,
      };
    }
    i.makeAdsPlacePageSet = l;
  },
  66,
);
