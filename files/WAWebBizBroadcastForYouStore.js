__d(
  "WAWebBizBroadcastForYouStore",
  [
    "WACryptoSha256",
    "WAJids",
    "WAWebBizBroadcastForYouFailureLog",
    "WAWebMediaStore",
    "WAWebUserPrefsIndexedDBStorage",
    "WAWebUserUtils",
    "WAWebWidToJid",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "WABizBroadcastForYouSuggestion",
      s = "_bbforyou_",
      u = [
        "native_ad",
        "catalog",
        "facebook",
        "instagram",
        "label",
        "status",
        "profile_photo",
        "none",
      ];
    function c() {
      return o("WAWebWidToJid").userLidtoLidUserJid(
        o("WAWebUserUtils").getMeLidUserOrThrow(),
      );
    }
    function d() {
      var t = C(o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(e));
      return (t == null ? void 0 : t.ownerId) === g() ? t : null;
    }
    async function m() {
      var e = d();
      if (e == null || e.source === "none")
        return e != null ? { bytes: null, record: e } : null;
      var t =
        e.imageKey != null
          ? await o("WAWebMediaStore").LruMediaStore.get(e.imageKey)
          : null;
      return t != null && e.ownerId === g() ? { bytes: t, record: e } : null;
    }
    async function p(t, n) {
      var r,
        a =
          n != null && t.assetId != null ? await h(t.source, t.assetId) : null;
      if (
        b(t.source, t.assetId, a, t.mimetype) != null &&
        !(
          a != null &&
          n != null &&
          (await o("WAWebMediaStore").LruMediaStore.put(a, n),
          (await o("WAWebMediaStore").LruMediaStore.get(a)) == null)
        ) &&
        t.ownerId === g()
      ) {
        var i = (r = d()) == null ? void 0 : r.imageKey;
        (await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
          e,
          babelHelpers.extends({}, t, { imageKey: a }),
        ),
          await y(i, a));
      }
    }
    async function _(t) {
      await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(e, t);
    }
    async function f(t) {
      var n;
      if (t === g()) {
        var r = (n = d()) == null ? void 0 : n.imageKey;
        (await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.remove(e),
          await y(r, null));
      }
    }
    function g() {
      var e = o("WAWebUserUtils").getMaybeMeLidUser();
      return e != null ? o("WAWebWidToJid").userLidtoLidUserJid(e) : null;
    }
    async function h(e, t) {
      return "" + s + e + "_" + (await o("WACryptoSha256").sha256Str(t));
    }
    async function y(e, t) {
      e != null &&
        e !== t &&
        (await o("WAWebMediaStore")
          .LruMediaStore.del(e)
          .catch(function (e) {
            o("WAWebBizBroadcastForYouFailureLog").logForYouFailure(
              "bb-for-you-image-delete-failed",
              "BB For You previous image delete failed",
              e,
            );
          }));
    }
    function C(e) {
      if (e == null || typeof e != "object" || e.version !== 1) return null;
      var t = e.fetchedAtMs,
        n = e.segment,
        r =
          typeof e.ownerId == "string"
            ? o("WAJids").validateLidUserJid(e.ownerId)
            : null,
        a = b(e.source, e.assetId, e.imageKey, e.mimetype);
      return typeof t != "number" ||
        r == null ||
        typeof n != "string" ||
        a == null
        ? null
        : babelHelpers.extends({}, a, {
            button: S(e.button),
            fetchedAtMs: t,
            ownerId: r,
            segment: n,
            text: R(e.text),
            version: 1,
          });
    }
    function b(e, t, n, r) {
      var o = u.find(function (t) {
          return t === e;
        }),
        a = R(t),
        i = R(n),
        l = R(r);
      return o == null || !v(o, i) || (o !== "none" && (a == null || l == null))
        ? null
        : { assetId: a, imageKey: i, mimetype: l, source: o };
    }
    function v(e, t) {
      return e === "none"
        ? t == null
        : (t == null ? void 0 : t.startsWith("" + s + e + "_")) === !0;
    }
    function S(e) {
      if (e == null || typeof e != "object") return null;
      var t = e.displayText,
        n = e.url;
      return typeof t == "string" && typeof n == "string"
        ? { displayText: t, url: n }
        : null;
    }
    function R(e) {
      return typeof e == "string" ? e : null;
    }
    ((l.getForYouOwnerId = c),
      (l.readForYouRecord = d),
      (l.readForYouSuggestion = m),
      (l.saveForYouSuggestion = p),
      (l.updateForYouRecord = _),
      (l.clearForYouSuggestion = f));
  },
  98,
);
