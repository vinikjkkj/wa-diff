__d(
  "C4GFalcoLoggerDeferred",
  ["requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")("C4gEngagementFalcoEvent").__setRef(
      "C4GFalcoLoggerDeferred",
    );
    function s(t) {
      var n = t.action,
        r = t.category_id,
        o = t.client_extras,
        a = t.community_id,
        i = t.entry_point,
        l = t.event,
        s = t.field_value,
        u = t.group_id,
        c = t.parent_surface,
        d = t.source,
        m = t.surface,
        p = t.thread_id;
      e.onReady(function (e) {
        return e.log(function () {
          return {
            action: n,
            category_id: r,
            client_extras: o,
            community_id: a,
            entry_point: i,
            event: l,
            field_value: s,
            group_id: u,
            parent_surface: c,
            source: d,
            surface: m,
            thread_id: p,
          };
        });
      });
    }
    l.logC4GEngagementFalcoEvent = s;
  },
  98,
);
