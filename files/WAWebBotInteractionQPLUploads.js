__d(
  "WAWebBotInteractionQPLUploads",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Map();
    function l(e) {
      return {
        endedRequestKeys: new Set(),
        expectedMediaCount: e != null ? e : 1,
        startedRequestKeys: new Set(),
      };
    }
    function s(t) {
      var n = t.collectionKey,
        r = t.expectedMediaCount,
        o = t.requestKey;
      n != null && r != null && e.set(n, o);
    }
    function u(t) {
      return e.get(t);
    }
    function c(t) {
      var n = t.collectionKey,
        r = t.requestKey;
      n != null && e.get(n) === r && e.delete(n);
    }
    function d(e, t) {
      return g(e) || e.startedRequestKeys.has(t)
        ? null
        : (e.startedRequestKeys.add(t),
          { isFirstUpload: e.startedRequestKeys.size === 1 });
    }
    function m(e, t) {
      return g(e) || !f(e, t) ? !1 : (e.endedRequestKeys.add(t), g(e));
    }
    function p(e, t) {
      return !g(e) && !e.endedRequestKeys.has(t);
    }
    function _(e) {
      return e.startedRequestKeys.size > 0 && !g(e);
    }
    function f(e, t) {
      return e.startedRequestKeys.has(t) && !e.endedRequestKeys.has(t);
    }
    function g(e) {
      return e.endedRequestKeys.size >= e.expectedMediaCount;
    }
    ((i.createBotInteractionQplUploads = l),
      (i.rememberCollectionRequestKey = s),
      (i.getCollectionRequestKey = u),
      (i.clearCollectionRequestKey = c),
      (i.claimUploadStart = d),
      (i.claimUploadEnd = m),
      (i.canFailUpload = p),
      (i.hasPendingUploads = _));
  },
  66,
);
