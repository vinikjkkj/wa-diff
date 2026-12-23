__d(
  "WAWebBizBroadcastTos",
  [
    "WAComms",
    "WAExponentialBackoff",
    "WALogger",
    "WAPromiseTimeout",
    "WASmaxUserNoticeGetDisclosureStageByIdsRPC",
    "WATimeUtils",
    "WAWebEventEmitter",
    "WAWebPDFNTypes",
    "WAWebSetUserDisclosureStageJob",
    "WAWebTos",
    "WAWebUserPrefsStore",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = "20250915",
      c = "biz_broadcast_soft_opt_in",
      d = {
        maxTimeout: 16e3,
        minTimeout: 1e3,
        retries: 3,
        signal: new AbortController().signal,
      },
      m = !1,
      p = "pending",
      _ = new (r("WAWebEventEmitter"))();
    function f() {
      return (h(), u);
    }
    function g() {
      return (h(), p);
    }
    function h() {
      m ||
        ((m = !0),
        C()
          ? (p = "success")
          : v().then(
              function () {
                return y("success");
              },
              function () {
                return y("error");
              },
            ));
    }
    function y(e) {
      ((p = e), _.trigger("change"));
    }
    function C() {
      var e = r("WAWebUserPrefsStore").getUser("TOS_STATE_" + u);
      return (
        e === "ACCEPTED" ||
        r("WAWebUserPrefsStore").getUser(c) === !0 ||
        e === "SOFT_OPT_IN"
      );
    }
    function b() {
      (r("WAWebUserPrefsStore").setUser("TOS_STATE_" + u, "SOFT_OPT_IN"),
        r("WAWebUserPrefsStore").setUser(c, !0),
        _.trigger("change"));
    }
    async function v() {
      await o("WAExponentialBackoff").exponentialBackoff(d, async function (t) {
        var n;
        try {
          var a = o("WATimeUtils").unixTime();
          (await o("WAPromiseTimeout").promiseTimeout(
            o("WAComms").waitForConnection(),
            3e4,
            "waitForConnection timed out",
          ),
            (n = await o(
              "WASmaxUserNoticeGetDisclosureStageByIdsRPC",
            ).sendGetDisclosureStageByIdsRPC({
              getDisclosureStageByIdArgs: [
                {
                  getDisclosureStageByIdId: Number(u),
                  getDisclosureStageByIdT: a,
                },
              ],
            })));
        } catch (n) {
          return (
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[biz-broadcast-tos] sync error",
                  ])),
              )
              .catching(r("getErrorSafe")(n)),
            t(n instanceof Error ? n : r("err")(String(n)))
          );
        }
        if (n.name !== "GetDisclosureStageByIdsResponseClientSuccess")
          throw (
            o("WALogger").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[biz-broadcast-tos] sync failed: ",
                  "",
                ])),
              n.name,
            ),
            r("err")("[biz-broadcast-tos] sync failed: " + n.name)
          );
        var i = n.value.notice.find(function (e) {
          return e.id === Number(u);
        });
        i != null &&
          (i.stage === o("WAWebPDFNTypes").DISCLOSURE_STAGE.SOFT_OPT_IN ||
            i.stage === o("WAWebPDFNTypes").DISCLOSURE_STAGE.ACCEPTED) &&
          b();
      });
    }
    function S() {
      var e = r("WAWebUserPrefsStore").getUser("TOS_STATE_" + u);
      return {
        isSoftOptInAccepted: r("WAWebUserPrefsStore").getUser(c) === !0,
        persistedState: typeof e == "string" ? e : null,
        syncResult: p,
        tosManagerState: o("WAWebTos").TosManager.getState(f()),
      };
    }
    async function R() {
      (b(),
        await o("WAWebSetUserDisclosureStageJob").setUserDisclosureStage(
          Number(u),
          o("WAWebPDFNTypes").DISCLOSURE_STAGE.SOFT_OPT_IN,
        ));
    }
    ((l.bizBroadcastTosEmitter = _),
      (l.getBizBroadcastTosId = f),
      (l.getBizBroadcastTosSyncResult = g),
      (l.isBizBroadcastTosAccepted = C),
      (l.getBizBroadcastTosDebugInfo = S),
      (l.acceptBizBroadcastTos = R));
  },
  98,
);
