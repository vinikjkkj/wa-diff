__d(
  "WAWebHatchSpacesState",
  ["WAWebHatchSpacesLedger", "WAWebHatchSpacesSnapshot"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
      spaces: new Map(),
      icons: new Map(),
      rowTsMs: new Map(),
      serverActionsTsMs: new Map(),
      removalTsMs: new Map(),
      iconTsMs: new Map(),
      pendingSnapshot: null,
      snapshotTsMs: 0,
      snapshotsApplied: 0,
    };
    function s(e, t) {
      return t.kind === "snapshot_chunk"
        ? o("WAWebHatchSpacesSnapshot").reduceHatchSpacesSnapshotChunk(e, t)
        : t.kind === "updated"
          ? u(e, t)
          : c(e, t);
    }
    function u(e, t) {
      var n,
        r,
        a = _(e, t);
      if (
        !o("WAWebHatchSpacesLedger").admitRow(e, t.space.itemKey, !1, t.tsMs)
      ) {
        var i = d(e, t);
        return f(i, i.spaces, a);
      }
      var l = new Map(e.spaces);
      return (
        l.set(
          t.space.itemKey,
          babelHelpers.extends({}, t.space, {
            hasServerActions:
              (n = t.space.hasServerActions) != null
                ? n
                : (r = e.spaces.get(t.space.itemKey)) == null
                  ? void 0
                  : r.hasServerActions,
          }),
        ),
        babelHelpers.extends({}, e, {
          spaces: l,
          icons: o("WAWebHatchSpacesLedger").referencedBy(
            a.icons,
            l,
            e.pendingSnapshot,
          ),
          iconTsMs: o("WAWebHatchSpacesLedger").referencedBy(
            a.iconTsMs,
            l,
            e.pendingSnapshot,
          ),
          rowTsMs: o("WAWebHatchSpacesLedger").recorded(
            e.rowTsMs,
            o("WAWebHatchSpacesLedger").rowKey(t.space.itemKey, !1),
            t.tsMs,
          ),
          serverActionsTsMs:
            t.space.hasServerActions != null
              ? o("WAWebHatchSpacesLedger").recorded(
                  e.serverActionsTsMs,
                  t.space.itemKey,
                  t.tsMs,
                )
              : e.serverActionsTsMs,
        })
      );
    }
    function c(e, t) {
      if (!o("WAWebHatchSpacesLedger").admitRow(e, t.itemKey, !0, t.tsMs))
        return m(e, t);
      var n = new Map(e.spaces);
      return (
        n.delete(t.itemKey),
        babelHelpers.extends({}, e, {
          spaces: n,
          icons: o("WAWebHatchSpacesLedger").referencedBy(
            e.icons,
            n,
            e.pendingSnapshot,
          ),
          iconTsMs: o("WAWebHatchSpacesLedger").referencedBy(
            e.iconTsMs,
            n,
            e.pendingSnapshot,
          ),
          rowTsMs: o("WAWebHatchSpacesLedger").recorded(
            e.rowTsMs,
            o("WAWebHatchSpacesLedger").rowKey(t.itemKey, !0),
            t.tsMs,
          ),
          serverActionsTsMs: p(e.serverActionsTsMs, t.itemKey),
          removalTsMs: o("WAWebHatchSpacesLedger").recorded(
            e.removalTsMs,
            t.itemKey,
            t.tsMs,
          ),
        })
      );
    }
    function d(e, t) {
      var n,
        r,
        a = t.space,
        i = a.hasServerActions,
        l = a.itemKey,
        s = e.spaces.get(l),
        u = Math.max(
          e.snapshotTsMs,
          (n = e.serverActionsTsMs.get(l)) != null ? n : 0,
        ),
        c = (r = e.removalTsMs.get(l)) != null ? r : 0;
      return i == null || s == null || t.tsMs <= u || t.tsMs < c
        ? e
        : babelHelpers.extends({}, e, {
            spaces: new Map(e.spaces).set(
              l,
              babelHelpers.extends({}, s, { hasServerActions: i }),
            ),
            serverActionsTsMs: o("WAWebHatchSpacesLedger").recorded(
              e.serverActionsTsMs,
              l,
              t.tsMs,
            ),
          });
    }
    function m(e, t) {
      var n,
        r,
        a = t.itemKey,
        i = t.tsMs;
      if (
        i <= e.snapshotTsMs ||
        i <= ((n = e.removalTsMs.get(a)) != null ? n : 0)
      )
        return e;
      var l = o("WAWebHatchSpacesLedger").recorded(e.removalTsMs, a, i),
        s = e.spaces.get(a),
        u = (r = e.serverActionsTsMs.get(a)) != null ? r : e.snapshotTsMs;
      return s == null || i < u
        ? babelHelpers.extends({}, e, { removalTsMs: l })
        : babelHelpers.extends({}, e, {
            spaces: new Map(e.spaces).set(
              a,
              babelHelpers.extends({}, s, { hasServerActions: void 0 }),
            ),
            serverActionsTsMs: p(e.serverActionsTsMs, a),
            removalTsMs: l,
          });
    }
    function p(e, t) {
      if (!e.has(t)) return e;
      var n = new Map(e);
      return (n.delete(t), n);
    }
    function _(e, t) {
      var n = new Set(t.invalidIconUrls);
      for (var r of t.icons.keys()) n.add(r);
      var a = Array.from(n).filter(function (n) {
        return o("WAWebHatchSpacesLedger").admit(
          t.tsMs,
          e.snapshotTsMs,
          e.iconTsMs.get(n),
        );
      });
      if (a.length === 0) return { iconTsMs: e.iconTsMs, icons: e.icons };
      var i = new Map(e.icons),
        l = new Map(e.iconTsMs);
      for (var s of a) {
        t.tsMs !== 0 && l.set(s, t.tsMs);
        var u = t.invalidIconUrls.has(s) ? null : t.icons.get(s);
        u == null ? i.delete(s) : i.set(s, u);
      }
      return { iconTsMs: l, icons: i };
    }
    function f(e, t, n) {
      var r = o("WAWebHatchSpacesLedger").referencedBy(
          n.icons,
          t,
          e.pendingSnapshot,
        ),
        a = o("WAWebHatchSpacesLedger").referencedBy(
          n.iconTsMs,
          t,
          e.pendingSnapshot,
        );
      return g(r, e.icons) && g(a, e.iconTsMs)
        ? e
        : babelHelpers.extends({}, e, { icons: r, iconTsMs: a });
    }
    function g(e, t) {
      if (e === t) return !0;
      if (e.size !== t.size) return !1;
      for (var n of e) {
        var r = n[0],
          o = n[1];
        if (!t.has(r) || t.get(r) !== o) return !1;
      }
      return !0;
    }
    ((l.EMPTY_HATCH_SPACES_STATE = e), (l.reduceHatchSpacesEvent = s));
  },
  98,
);
