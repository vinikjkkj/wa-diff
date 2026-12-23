__d(
  "WAWebOpenNewsletterMessageInsightsAction",
  [
    "WALogger",
    "WAWebDrawerManager",
    "WAWebKeyboardTabUtils",
    "WAWebNewsletterMessageInsightsDrawerLoadable",
    "WAWebNewsletterMessageInsightsLogger",
    "WAWebStateUtils",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react"));
    function c(e) {
      var t = o("WAWebStateUtils").unproxy(e);
      (o("WAWebNewsletterMessageInsightsLogger")
        .logNewsletterMessageInsightsOpen(t)
        .catch(m),
        o("WAWebDrawerManager").DrawerManager.openDrawerRight(
          u.jsx(
            o("WAWebNewsletterMessageInsightsDrawerLoadable")
              .NewsletterMessageInsightsDrawerLoadable,
            { msg: t, onClose: d },
            t.id.toString(),
          ),
          {
            transition: "slide-left",
            focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE,
            noFocus: !0,
          },
        ));
    }
    function d() {
      o("WAWebDrawerManager").DrawerManager.closeDrawerRight();
    }
    function m(t) {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[newsletter-message-insights] could not log the Insights open",
            ])),
        )
        .catching(r("getErrorSafe")(t))
        .sendLogs("newsletter-message-insights-open-log-failed");
    }
    l.openNewsletterMessageInsights = c;
  },
  98,
);
