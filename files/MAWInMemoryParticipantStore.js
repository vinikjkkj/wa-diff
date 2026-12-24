__d(
  "MAWInMemoryParticipantStore",
  [
    "FBLogger",
    "MAWBridge",
    "MAWDbParticipant",
    "MAWDexie",
    "MAWDexieTable",
    "MAWInMemoryStore",
    "MAWTransactionMode",
    "MAWUserJidWrapper",
    "WAJids",
    "WATimeUtils",
    "clearTimeout",
    "err",
    "getErrorSafe",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new (o("MAWInMemoryStore").MAWInMemoryStore)(
        "participants",
        function (e) {
          return e.id;
        },
      ),
      s = 1e4,
      u = new Map(),
      c = function () {
        return o("MAWDexieTable").getDexiePSDItem("participantsAccessMode");
      };
    function d(e) {
      var t = u.get(e);
      (t != null && r("clearTimeout")(t), u.delete(e));
    }
    function m(e) {
      (d(e),
        u.set(
          e,
          r("setTimeout")(function () {
            u.delete(e);
          }, s),
        ));
    }
    function p() {
      (u.forEach(function (e) {
        r("clearTimeout")(e);
      }),
        u.clear());
    }
    function _() {
      (e.clear(), p());
    }
    function f() {
      return o("MAWInMemoryStore").getReadwriteInMemoryStore(e, c);
    }
    function g() {
      return o("MAWInMemoryStore").getReadonlyCommittedViewOfInMemoryStore(e);
    }
    function h() {
      return e.committedView();
    }
    function y() {
      return o("MAWInMemoryStore").getNonTxReadwriteInMemoryStore(e);
    }
    function C() {
      return r("MAWDexie").currentTransaction != null &&
        c() === o("MAWTransactionMode").READWRITE
        ? f().view()
        : h();
    }
    function b() {
      if (r("MAWDexie").currentTransaction == null) return y();
      if (c() !== o("MAWTransactionMode").READWRITE)
        throw r("err")(
          "Participant writes inside a transaction require a READWRITE lock",
        );
      return f();
    }
    function v(t, n) {
      e.hydrate(babelHelpers.extends({}, n, { id: t }));
    }
    function S(t, n) {
      return e.getCommitted(o("MAWDbParticipant").craftParticipantId(t, n));
    }
    function R(t, n) {
      if (n.length === 0) return [];
      var r = o("WATimeUtils").castMilliSecondsToUnixTime(0);
      return n.map(function (n) {
        var a = {
          addressable: n.addressable,
          deliveredWatermarkTs: r,
          id: o("MAWDbParticipant").craftParticipantId(t, n.userJid),
          lastReadWatermarkTs: r,
          threadJid: t,
          type: n.type,
          userJid: n.userJid,
        };
        return (d(a.id), e.hydrate(a), a);
      });
    }
    function L(e, t) {
      if (t.length === 0) return [];
      var n = b(),
        a = [],
        i = t.map(function (t) {
          var r = o("MAWDbParticipant").craftParticipantId(e, t),
            i = n.get(r);
          return (i != null && a.push(i), n.delete(r), r);
        }),
        l = r("MAWDexie").currentTransaction;
      return (
        l == null
          ? i.forEach(m)
          : l.on("complete", function () {
              i.forEach(m);
            }),
        a
      );
    }
    function E(t, n, r) {
      if (n.length === 0) return [];
      var o = [];
      return (
        n.forEach(function (n) {
          var a = S(t, n);
          if (a != null) {
            var i = babelHelpers.extends({}, a, { type: r });
            (e.hydrate(i), o.push(i));
          }
        }),
        o
      );
    }
    function k(t) {
      if (t.length !== 0) {
        var n = o("MAWUserJidWrapper").getMyUserJid(),
          r = e.committedView(),
          a = o("WATimeUtils").castMilliSecondsToUnixTime(0);
        for (var i of t) {
          var l = o("WAJids").interpretAsUserJid(i);
          if (l != null) {
            var s = l === n ? [n] : [n, l];
            for (var u of s) {
              var c = o("MAWDbParticipant").craftParticipantId(i, u);
              r.get(c) == null &&
                e.hydrate({
                  deliveredWatermarkTs: a,
                  id: c,
                  lastReadActionTs: a,
                  lastReadWatermarkTs: a,
                  threadJid: i,
                  type: "participant",
                  userJid: u,
                });
            }
          }
        }
      }
    }
    function I(e) {
      var t = e.isAdmin,
        n = e.isInvited,
        r = e.isSuperAdmin;
      return r
        ? "superadmin"
        : t
          ? "admin"
          : n
            ? "invitedParticipant"
            : "participant";
    }
    async function T(e) {
      if (e.length !== 0)
        try {
          var t = await o("MAWBridge")
            .getBridge()
            .sendAndReceive(
              "event",
              "getLSDBParticipants",
              { chatJids: [].concat(e) },
              void 0,
              void 0,
              { toLastActiveClient: !0 },
            );
          for (var n of t) {
            var a = n[0],
              i = n[1];
            D(a, i);
          }
        } catch (e) {
          r("FBLogger")("wmi")
            .catching(r("getErrorSafe")(e))
            .warn("Failed to hydrate in-memory participants store from LSDB");
        }
    }
    function D(t, n) {
      var r = e.committedView();
      for (var a of n) {
        var i = o("MAWDbParticipant").craftParticipantId(t, a.userJid),
          l = o("WATimeUtils").castMilliSecondsToUnixTime(
            a.deliveredWatermarkTimestampMs,
          ),
          s = o("WATimeUtils").castMilliSecondsToUnixTime(
            a.readWatermarkTimestampMs,
          ),
          c = o("WATimeUtils").castMilliSecondsToUnixTime(
            a.readActionTimestampMs,
          ),
          d = r.get(i);
        if (!(d == null && u.has(i))) {
          if (d == null) {
            e.hydrate({
              deliveredWatermarkTs: l,
              id: i,
              lastReadActionTs: c,
              lastReadWatermarkTs: s,
              threadJid: t,
              type: I(a),
              userJid: a.userJid,
            });
            continue;
          }
          e.hydrate(
            babelHelpers.extends({}, d, {
              deliveredWatermarkTs:
                l > d.deliveredWatermarkTs ? l : d.deliveredWatermarkTs,
              lastReadActionTs:
                d.lastReadActionTs == null || c > d.lastReadActionTs
                  ? c
                  : d.lastReadActionTs,
              lastReadWatermarkTs:
                s > d.lastReadWatermarkTs ? s : d.lastReadWatermarkTs,
            }),
          );
        }
      }
    }
    var x = 8e3;
    function $(e) {
      if (e.length === 0) return Promise.resolve();
      var t = T(e),
        n = !1,
        o = new Promise(function (e) {
          r("setTimeout")(function () {
            (n ||
              r("FBLogger")("wmi").warn(
                "Group participants hydration timed out; proceeding optimistically and reconciling async",
              ),
              e());
          }, x);
        });
      return Promise.race([
        t.then(function () {
          n = !0;
        }),
        o,
      ]);
    }
    ((l.clearInMemoryParticipantStore = _),
      (l.getReadwriteInMemoryParticipantsStore = f),
      (l.getReadonlyInMemoryParticipantsStore = g),
      (l.getCommittedInMemoryParticipantsStore = h),
      (l.getNonTxReadwriteInMemoryParticipantsStore = y),
      (l.getInMemoryParticipantsStore = C),
      (l.getReadwriteInMemoryParticipantsStoreForCurrentContext = b),
      (l.hydrateParticipantsStore = v),
      (l.getCommittedInMemoryParticipant = S),
      (l.insertInMemoryParticipants = R),
      (l.deleteInMemoryParticipants = L),
      (l.updateInMemoryParticipantTypes = E),
      (l.seedOneToOneParticipantsStore = k),
      (l.hydrateParticipantsStoreFromLSDB = T),
      (l.hydrateParticipantsStoreFromSnapshot = D),
      (l.hydrateGroupParticipantsFromLSDBWithTimeout = $));
  },
  98,
);
