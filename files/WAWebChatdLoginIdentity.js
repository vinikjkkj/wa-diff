__d(
  "WAWebChatdLoginIdentity",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebABPropsLocalStorage",
    "WAWebCriticalEventWamEvent",
    "WAWebFailureErrorCodes",
    "WAWebProtobufsWa6.pb",
    "WAWebRuntimeEnvironmentUtils",
    "WAWebUserPrefsMeUser",
    "WAWebUserUtils",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 0,
      u = "chatd_lid_login_rejected",
      c = "chatd_lid_login_self_lid_missing",
      d = "chatd_lid_login_pn_fallback_rejected",
      m = new Set([
        o("WAWebFailureErrorCodes").FAILURE_REASON.REASON_GENERIC_FAILURE,
        o("WAWebFailureErrorCodes").FAILURE_REASON.REASON_NOT_AUTHORIZED,
        o("WAWebFailureErrorCodes").FAILURE_REASON.REASON_LOCKED,
      ]),
      p = !1,
      _ = !1,
      f = !1,
      g = !1,
      h = !1,
      y = !1;
    function C() {
      var e;
      _ = !f && I();
      var t = E(_);
      if (((p = t != null), t != null))
        return {
          username: parseInt(t.user, 10),
          device: t.getDeviceId(),
          product: o("WAWebProtobufsWa6.pb").ClientPayload$Product.WHATSAPP_LID,
        };
      var n = o("WAWebUserUtils").getMeDevicePnOrThrow_DO_NOT_USE();
      return {
        username: parseInt(n.user, 10),
        device: (e = n.device) != null ? e : s,
      };
    }
    function b(t) {
      return m.has(t)
        ? h
          ? ((h = !1),
            new (o("WAWebCriticalEventWamEvent").CriticalEventWamEvent)({
              name: d,
              debug: String(t),
            }).commit(),
            !1)
          : !p || o("WAWebUserPrefsMeUser").getMaybeMeDevicePn() == null
            ? !1
            : ((f = !0),
              (p = !1),
              (h = !0),
              (y = _),
              o("WALogger").LOG(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[comms] chatd rejected the LID login with ",
                    ", falling back to PN",
                  ])),
                t,
              ),
              new (o("WAWebCriticalEventWamEvent").CriticalEventWamEvent)({
                name: u,
                debug: String(t),
              }).commit(),
              !0)
        : !1;
    }
    function v() {
      h = !1;
    }
    function S() {
      return p;
    }
    function R() {
      return _;
    }
    function L() {
      return h
        ? y
          ? "pn_retry_after_gk_decided_lid"
          : "other"
        : _
          ? p
            ? "gk_decided_lid"
            : "gk_decided_pn"
          : "other";
    }
    function E(e) {
      if (
        f ||
        (!k(e) && o("WAWebUserPrefsMeUser").getMaybeMeDevicePn() != null)
      )
        return null;
      var t = o("WAWebUserPrefsMeUser").getMaybeMeDeviceLid(!1);
      return (
        t == null &&
          !g &&
          ((g = !0),
          new (o("WAWebCriticalEventWamEvent").CriticalEventWamEvent)({
            name: c,
          }).commit()),
        t
      );
    }
    function k(e) {
      return e
        ? r("gkx")("29346")
        : o("WAWebABProps").getABPropConfigValue("prefer_lid_for_chatd_login");
    }
    function I() {
      return (
        !o("WAWebRuntimeEnvironmentUtils").isWorker() &&
        !o("WAWebABPropsLocalStorage").isABPropsAfterFirstSync()
      );
    }
    ((l.getChatdLoginIdentity = C),
      (l.maybeFallBackToPnLogin = b),
      (l.onChatdLoginSucceeded = v),
      (l.didLastChatdLoginUseLid = S),
      (l.wasLastChatdLoginDecidedByGk = R),
      (l.getLastChatdLoginKind = L));
  },
  98,
);
