__d(
  "AdsSABRCTAMediaShadowSession",
  ["AdDraftFragmentSource", "AdsCreationSession"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new WeakMap(),
      u = new WeakSet(),
      c = new Set([
        (e = r("AdDraftFragmentSource")).CLICK_QUICK_CREATE,
        e.CLICK_CONTEXTUAL_MENU,
        e.CREATE_AD_CONTEXTUAL,
        e.CREATE_AD_SET_CONTEXTUAL,
      ]);
    function d(e) {
      return s.get(e);
    }
    function m(e) {
      var t,
        n = o("AdsCreationSession").getActiveCreationSession(
          e.creationSessionID,
        ),
        r = e.creationSessionSpecIndex,
        a = e.creationSessionSpecCount;
      if (
        e.creationSessionID == null ||
        n == null ||
        !n.isOrdinaryCreate ||
        e.creationSource !== n.source ||
        !c.has(e.creationSource) ||
        e.duplicationSourceAdgroupID != null ||
        e.mockupID != null ||
        r == null ||
        a == null ||
        a < 1 ||
        r < 0 ||
        r >= a
      )
        return !1;
      var i = s.get(n);
      if (
        (i == null &&
          ((i = {
            attempted: !1,
            cohorts: new Map(),
            parentIDs: new Set(),
            relatedIDs: new Set(),
            expectedCohorts: a,
            enteredEditor: u.has(n),
            loading: !1,
            onReady: void 0,
            pending: new Map(),
            queued: new Map(),
          }),
          s.set(n, i)),
        i.expectedCohorts !== a || i.cohorts.has(r))
      )
        return !1;
      i.cohorts.set(r, (t = e.adgroupIDs) != null ? t : []);
      for (var l of [].concat(
        (d = e.adgroupIDs) != null ? d : [],
        (m = e.creationSessionParentIDs) != null ? m : [],
        (p = e.campaignIDs) != null ? p : [],
        (_ = e.campaignGroupIDs) != null ? _ : [],
      )) {
        var d, m, p, _;
        i.relatedIDs.add(l);
      }
      for (var f of [].concat(
        (g = e.creationSessionParentIDs) != null ? g : [],
        (h = e.campaignIDs) != null ? h : [],
        (y = e.campaignGroupIDs) != null ? y : [],
      )) {
        var g, h, y;
        i.parentIDs.add(f);
      }
      return (
        (i.pending.size > 0 || i.queued.size > 0) &&
          (i.onReady == null || i.onReady()),
        !0
      );
    }
    function p(e) {
      return Array.from(e.cohorts.entries())
        .sort(function (e, t) {
          var n = e[0],
            r = t[0];
          return n - r;
        })
        .flatMap(function (e) {
          var t = e[1];
          return t;
        });
    }
    function _(e) {
      var t = o("AdsCreationSession").getActiveCreationSession(),
        n = t != null ? s.get(t) : null;
      e.forEach(function (e) {
        (n == null || n.pending.delete(e), n == null || n.queued.delete(e));
      });
    }
    function f() {
      var e = o("AdsCreationSession").getActiveCreationSession(),
        t = e != null ? s.get(e) : null;
      e != null &&
        (t == null || t.cohorts.size < t.expectedCohorts) &&
        (o("AdsCreationSession").endCreationSession(),
        t == null || t.pending.clear(),
        t == null || t.queued.clear());
    }
    function g(e, t, n, r, a) {
      a === void 0 && (a = !1);
      var i = o("AdsCreationSession").getActiveCreationSession(),
        l = i != null ? s.get(i) : null;
      if (i != null) {
        if (l == null) {
          e === "edit" && !r && n === "create"
            ? u.add(i)
            : u.has(i) &&
              (e !== "edit" || r) &&
              o("AdsCreationSession").endCreationSession();
          return;
        }
        var c =
          t != null &&
          t.length > 0 &&
          t.every(function (e) {
            return l.relatedIDs.has(e);
          });
        if (
          !(
            l.enteredEditor &&
            e === "edit" &&
            !r &&
            c &&
            a &&
            (t == null
              ? void 0
              : t.every(function (e) {
                  return l.parentIDs.has(e);
                })) === !0
          )
        ) {
          if (e === "edit" && !r && n === "create" && c) {
            l.enteredEditor = !0;
            return;
          }
          ((l.enteredEditor && (e !== "edit" || r || !c)) ||
            (e === "edit" && n != null && n !== "create")) &&
            (o("AdsCreationSession").endCreationSession(),
            l.pending.clear(),
            l.queued.clear());
        }
      }
    }
    ((l.getShadowBudget = d),
      (l.registerCreatedAdgroupsForShadow = m),
      (l.orderedIDs = p),
      (l.cancelSABRCTAMediaShadowPending = _),
      (l.cancelCreationBeforeCompletion = f),
      (l.updateShadowCreationRoute = g));
  },
  98,
);
