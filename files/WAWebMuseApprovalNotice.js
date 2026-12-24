__d(
  "WAWebMuseApprovalNotice",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebBoolFunc",
    "WAWebBotGroupGatingUtils",
    "WAWebBotTos",
    "WAWebBotTosIds",
    "WAWebErrorBoundary.react",
    "WAWebLazyLoadedRetriable",
    "WAWebModalManager",
    "WAWebNoop",
    "WAWebNullFunc",
    "WAWebPDFNMetaModalLoadable",
    "err",
    "getErrorSafe",
    "react",
    "useWAWebOnUnmount",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = d || (d = o("react")),
      p = 1e4,
      _ = 200,
      f = !1,
      g = new Set(),
      h = new Set(),
      y = new Set(),
      C = new Set(),
      b = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")(
          "WAWebGroupAgentNonInitiatorNuxModal.react",
        )
          .__setRef("WAWebMuseApprovalNotice")
          .load();
      }, "MuseApprovalNuxModal");
    async function v(t) {
      var n = o("WAWebBotTosIds").getMuseGroupNonInitiatorNoticeId();
      if (n == null)
        return (
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[MuseApprovalNotice] no member notice ID; the request stays pending",
              ])),
          ),
          t == null ||
            t.onNuxOpenFailed == null ||
            t.onNuxOpenFailed(r("err")("No Muse member notice ID")),
          !1
        );
      if ((await D(), o("WAWebBotTos").hasAcceptedMuseGroupTos())) return !0;
      if ((L(t), f)) return !1;
      f = !0;
      try {
        var a = await S(Number(n), E);
        if ((a === "cancelled" && k(), a === "not_owed"))
          return (
            o("WALogger").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[MuseApprovalNotice] a Muse switch turned off before the NUX opened; no NUX is owed",
                ])),
            ),
            I(),
            !0
          );
      } catch (e) {
        var i = r("getErrorSafe")(e);
        (o("WALogger")
          .ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[MuseApprovalNotice] failed to open the NUX",
              ])),
          )
          .catching(i)
          .sendLogs("muse-approval-nux-open-failed"),
          k(i));
      }
      return !1;
    }
    async function S(e, t) {
      var n = await o("WAPromiseTimeout").promiseTimeout(
          Promise.all([
            b(),
            o(
              "WAWebPDFNMetaModalLoadable",
            ).WAWebPDFNMetaModalLoadable.preload(),
          ]),
          p,
          "Muse approval NUX load timed out",
        ),
        a = n[0],
        i = await o("WAWebModalManager").ModalManager.existsAsync();
      if (t()) return "cancelled";
      if (!o("WAWebBotGroupGatingUtils").isMuseGroupAgentRenderingEnabled())
        return "not_owed";
      var l = !1,
        s = null,
        u = function () {
          l || ((l = !0), k(s));
        },
        c = function (t) {
          return l || s != null ? !1 : ((s = t), !0);
        },
        d = function (t) {
          c(t) &&
            (i
              ? o("WAWebModalManager").ModalManager.closeSupportModal()
              : o("WAWebModalManager").closeModalManager(),
            u());
        },
        f = function () {
          c(r("err")("Muse approval NUX notice failed to load")) &&
            !i &&
            o("WAWebModalManager").closeModalManager();
        },
        g = m.jsx(o("WAWebErrorBoundary.react").ErrorBoundary, {
          fallback: o("WAWebNullFunc").returnNull,
          name: "muse-approval-nux",
          onError: d,
          children: m.jsx(R, {
            onUnmount: u,
            children: m.jsx(a, {
              minDisplayMsForDismissAcceptance: _,
              modalManagerType: i ? "support" : "modal",
              noticeId: e,
              onClosed: r("WAWebNoop"),
              onLoadError: f,
            }),
          }),
        });
      return (
        i
          ? o("WAWebModalManager").ModalManager.openSupportModal(g)
          : o("WAWebModalManager").ModalManager.open(g),
        "opened"
      );
    }
    function R(e) {
      var t = e.children,
        n = e.onUnmount;
      return (r("useWAWebOnUnmount")(n), t);
    }
    function L(e) {
      var t;
      (C.add(
        (t = e == null ? void 0 : e.isCancelled) != null
          ? t
          : o("WAWebBoolFunc").returnFalse,
      ),
        (e == null ? void 0 : e.onNuxClosed) != null && g.add(e.onNuxClosed),
        (e == null ? void 0 : e.onNuxNotOwed) != null && h.add(e.onNuxNotOwed),
        (e == null ? void 0 : e.onNuxOpenFailed) != null &&
          y.add(e.onNuxOpenFailed));
    }
    function E() {
      return Array.from(C).every(function (e) {
        return e();
      });
    }
    function k(e) {
      var t = Array.from(g),
        n = Array.from(y);
      (T(),
        e == null
          ? t.forEach(function (e) {
              return e();
            })
          : n.forEach(function (t) {
              return t(e);
            }));
    }
    function I() {
      var e = Array.from(h);
      (T(),
        e.forEach(function (e) {
          return e();
        }));
    }
    function T() {
      ((f = !1), C.clear(), g.clear(), h.clear(), y.clear());
    }
    async function D() {
      try {
        await o("WAPromiseTimeout").promiseTimeout(
          o("WAWebBotTos").refreshMuseGroupTosNotices(),
          o("WAWebBotTos").GROUP_NOTICE_CONFIRMATION_TIMEOUT_MS,
          "Muse group notice refresh timed out",
        );
      } catch (e) {
        o("WALogger")
          .WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[MuseApprovalNotice] notice stage refresh failed",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    l.canApproveMuseAgentRequest = v;
  },
  98,
);
