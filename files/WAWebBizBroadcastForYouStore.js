__d(
  "WAWebBizBroadcastForYouStore",
  [
    "WACryptoSha256",
    "WAJids",
    "WALogger",
    "WAWebMediaStore",
    "WAWebUserPrefsIndexedDBStorage",
    "WAWebUserUtils",
    "WAWebWidToJid",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "WABizBroadcastForYouSuggestion",
      u = "_bbforyou_",
      c = [
        "native_ad",
        "catalog",
        "facebook",
        "instagram",
        "label",
        "status",
        "profile_photo",
        "none",
      ];
    function d() {
      return o("WAWebWidToJid").userLidtoLidUserJid(
        o("WAWebUserUtils").getMeLidUserOrThrow(),
      );
    }
    function m() {
      var e = b(o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(s));
      return (e == null ? void 0 : e.ownerId) === h() ? e : null;
    }
    async function p() {
      var e = m();
      if (e == null || e.source === "none")
        return e != null ? { bytes: null, record: e } : null;
      var t =
        e.imageKey != null
          ? await o("WAWebMediaStore").LruMediaStore.get(e.imageKey)
          : null;
      return t != null && e.ownerId === h() ? { bytes: t, record: e } : null;
    }
    async function _(e, t) {
      var n,
        r =
          t != null && e.assetId != null ? await y(e.source, e.assetId) : null;
      if (
        v(e.source, e.assetId, r, e.mimetype) != null &&
        !(
          r != null &&
          t != null &&
          (await o("WAWebMediaStore").LruMediaStore.put(r, t),
          (await o("WAWebMediaStore").LruMediaStore.get(r)) == null)
        ) &&
        e.ownerId === h()
      ) {
        var a = (n = m()) == null ? void 0 : n.imageKey;
        (await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
          s,
          babelHelpers.extends({}, e, { imageKey: r }),
        ),
          await C(a, r));
      }
    }
    async function f(e) {
      await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(s, e);
    }
    async function g(e) {
      var t;
      if (e === h()) {
        var n = (t = m()) == null ? void 0 : t.imageKey;
        (await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.remove(s),
          await C(n, null));
      }
    }
    function h() {
      var e = o("WAWebUserUtils").getMaybeMeLidUser();
      return e != null ? o("WAWebWidToJid").userLidtoLidUserJid(e) : null;
    }
    async function y(e, t) {
      return "" + u + e + "_" + (await o("WACryptoSha256").sha256Str(t));
    }
    async function C(t, n) {
      t != null &&
        t !== n &&
        (await o("WAWebMediaStore")
          .LruMediaStore.del(t)
          .catch(function (t) {
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "BB For You previous image delete failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("bb-for-you-image-delete-failed");
          }));
    }
    function b(e) {
      if (e == null || typeof e != "object" || e.version !== 1) return null;
      var t = e.fetchedAtMs,
        n = e.segment,
        r =
          typeof e.ownerId == "string"
            ? o("WAJids").validateLidUserJid(e.ownerId)
            : null,
        a = v(e.source, e.assetId, e.imageKey, e.mimetype);
      return typeof t != "number" ||
        r == null ||
        typeof n != "string" ||
        a == null
        ? null
        : babelHelpers.extends({}, a, {
            button: R(e.button),
            fetchedAtMs: t,
            ownerId: r,
            segment: n,
            text: L(e.text),
            version: 1,
          });
    }
    function v(e, t, n, r) {
      var o = c.find(function (t) {
          return t === e;
        }),
        a = L(t),
        i = L(n),
        l = L(r);
      return o == null || !S(o, i) || (o !== "none" && (a == null || l == null))
        ? null
        : { assetId: a, imageKey: i, mimetype: l, source: o };
    }
    function S(e, t) {
      return e === "none"
        ? t == null
        : (t == null ? void 0 : t.startsWith("" + u + e + "_")) === !0;
    }
    function R(e) {
      if (e == null || typeof e != "object") return null;
      var t = e.displayText,
        n = e.url;
      return typeof t == "string" && typeof n == "string"
        ? { displayText: t, url: n }
        : null;
    }
    function L(e) {
      return typeof e == "string" ? e : null;
    }
    ((l.getForYouOwnerId = d),
      (l.readForYouRecord = m),
      (l.readForYouSuggestion = p),
      (l.saveForYouSuggestion = _),
      (l.updateForYouRecord = f),
      (l.clearForYouSuggestion = g));
  },
  98,
);
