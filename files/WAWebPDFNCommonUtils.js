__d(
  "WAWebPDFNCommonUtils",
  [
    "fbt",
    "$InternalEnum",
    "WAWebPDFNVariables",
    "WAWebTos",
    "WAWebUserDisclosureCollection",
    "isStringNullOrEmpty",
    "stylex",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = "ACCEPTED",
      c = n("$InternalEnum").Mirrored(["Meta", "WhatsApp"]),
      d = n("$InternalEnum").Mirrored(["Blocking", "NonBlocking"]);
    function m(e) {
      var t = o("WAWebUserDisclosureCollection").UserDisclosureCollection.get(
        e,
      );
      return t != null && t.accepted
        ? !0
        : o("WAWebTos").TosManager.getState(e) === u;
    }
    function p(e, t) {
      var n,
        a,
        i,
        l,
        s,
        u,
        c,
        d =
          e == null || (n = e.privacyDisclosureModal) == null
            ? void 0
            : n.bullets;
      d != null &&
        d.forEach(function (e) {
          ((e.text = g(e.text, t)),
            r("isStringNullOrEmpty")(e.secondaryText) ||
              (e.secondaryText = g(e.secondaryText, t)));
        });
      var m =
          e == null || (a = e.privacyDisclosureModal) == null
            ? void 0
            : a.footer,
        p = m != null ? f(g(m, t)) : m,
        y =
          e == null || (i = e.privacyDisclosureModal) == null
            ? void 0
            : i.iconDescription,
        C = {
          icon:
            e == null || (l = e.privacyDisclosureModal) == null
              ? void 0
              : l.icon,
          iconSvg:
            e == null || (s = e.privacyDisclosureModal) == null
              ? void 0
              : s.iconSvg,
          iconDescription:
            y != null ? o("WAWebPDFNVariables").replacePdfnVariables(y) : y,
        },
        b = h(e);
      return {
        bulletContent: _(d),
        footerContent: p,
        okText:
          typeof b == "string"
            ? o("WAWebPDFNVariables").replacePdfnVariables(b)
            : b,
        headerContent: C,
        title: o("WAWebPDFNVariables").replacePdfnVariables(
          (u =
            e == null || (c = e.privacyDisclosureModal) == null
              ? void 0
              : c.title) != null
            ? u
            : "",
        ),
      };
    }
    function _(e) {
      if (e == null) return e;
      var t = e.map(function (e) {
        var t = o("WAWebPDFNVariables").replacePdfnVariables(e.text),
          n = r("isStringNullOrEmpty")(e.secondaryText)
            ? e.secondaryText
            : f(e.secondaryText);
        return t === e.text && n === e.secondaryText
          ? e
          : babelHelpers.extends({}, e, { text: t, secondaryText: n });
      });
      return t.every(function (t, n) {
        return t === e[n];
      })
        ? e
        : t;
    }
    function f(e) {
      if (!e.includes("$[")) return e;
      for (
        var t = new DOMParser().parseFromString(e, "text/html"),
          n = t.createTreeWalker(t.body, NodeFilter.SHOW_TEXT),
          r = !1,
          a = n.nextNode();
        a != null;
        a = n.nextNode()
      ) {
        var i,
          l = (i = a.nodeValue) != null ? i : "",
          s = o("WAWebPDFNVariables").replacePdfnVariables(l);
        s !== l && ((a.nodeValue = s), (r = !0));
      }
      return r ? t.body.innerHTML : e;
    }
    function g(t, n) {
      var o = new DOMParser(),
        a = o.parseFromString(t, "text/html"),
        i = n != null ? n : {},
        l = i.linkXstyle;
      return (
        a.querySelectorAll("a").forEach(function (t) {
          (t.setAttribute("target", "_blank"),
            l && t.setAttribute("class", (e || (e = r("stylex")))(l)));
        }),
        a.body.innerHTML
      );
    }
    function h(e) {
      var t, n;
      return (t =
        e == null ||
        (n = e.privacyDisclosureModal) == null ||
        (n = n.primaryButton) == null
          ? void 0
          : n.label) != null
        ? t
        : s._(/*BTDS*/ "");
    }
    ((l.PdfnTheme = c),
      (l.PdfnNoticeType = d),
      (l.hasAcceptedTos = m),
      (l.getFormattedPdfnContent = p));
  },
  226,
);
