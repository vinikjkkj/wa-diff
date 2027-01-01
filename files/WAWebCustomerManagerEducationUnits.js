__d(
  "WAWebCustomerManagerEducationUnits",
  [
    "WAWebCustomerManagerEducationVideos",
    "WAWebCustomerManagerGating",
    "WAWebFaqUrl",
    "bx",
    "cr:18128",
    "fbs",
    "once",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 0x55469832115b2,
      s = 0x459c439b15cba,
      u = 0x522025591263c,
      c = "cm_education_importing_contacts",
      d = "cm_education_customer_profiles",
      m = r("once")(f),
      p = [];
    function _() {
      var e =
        n("cr:18128") == null
          ? void 0
          : n("cr:18128").getCustomerManagerEducationUnitsOverride();
      return e != null
        ? e
        : o("WAWebCustomerManagerGating").customerManagerEducationEnabled()
          ? m()
          : p;
    }
    function f() {
      return [g(), h()].concat(y()).filter(Boolean);
    }
    function g() {
      var t = o(
        "WAWebCustomerManagerEducationVideos",
      ).getCustomerManagerEducationVideoUrl("getting_started");
      if (t == null) return null;
      var n = r("bx").getURL(r("bx")("111359"));
      return {
        body: r("fbs")._(/*BTDS*/ "").toString(),
        ctaLabel: v(),
        ctaUrl: o("WAWebFaqUrl").getFullUrl(e),
        durationSeconds: null,
        id: "cm_education_getting_started",
        mediaType: "video",
        mediaUrl: t,
        posterUrl: n,
        thumbnailUrl: n,
        title: r("fbs")._(/*BTDS*/ "").toString(),
      };
    }
    function h() {
      var t = o(
        "WAWebCustomerManagerEducationVideos",
      ).getCustomerManagerEducationVideoUrl("finding_customers");
      if (t == null) return null;
      var n = r("bx").getURL(r("bx")("111913"));
      return {
        body: r("fbs")._(/*BTDS*/ "").toString(),
        ctaLabel: v(),
        ctaUrl: o("WAWebFaqUrl").getFullUrl(e),
        durationSeconds: null,
        id: "cm_education_finding_customers",
        mediaType: "video",
        mediaUrl: t,
        posterUrl: n,
        thumbnailUrl: n,
        title: r("fbs")._(/*BTDS*/ "").toString(),
      };
    }
    function y() {
      return C().map(b).filter(Boolean);
    }
    function C() {
      var e, t;
      return [
        {
          body: (e = r("fbs"))._(/*BTDS*/ "").toString(),
          id: c,
          thumbnailUrl: (t = r("bx")).getURL(t("13644")),
          title: e._(/*BTDS*/ "").toString(),
          url: o("WAWebFaqUrl").getFullUrl(s),
        },
        {
          body: e._(/*BTDS*/ "").toString(),
          id: d,
          thumbnailUrl: t.getURL(t("13641")),
          title: e._(/*BTDS*/ "").toString(),
          url: o("WAWebFaqUrl").getFullUrl(u),
        },
      ];
    }
    function b(e) {
      return e.url == null
        ? null
        : {
            body: e.body,
            ctaLabel: v(),
            ctaUrl: e.url,
            durationSeconds: null,
            id: e.id,
            mediaType: "image",
            mediaUrl: null,
            posterUrl: null,
            thumbnailUrl: e.thumbnailUrl,
            title: e.title,
          };
    }
    function v() {
      return r("fbs")._(/*BTDS*/ "").toString();
    }
    ((l.IMPORTING_CONTACTS_UNIT_ID = c),
      (l.CUSTOMER_PROFILES_UNIT_ID = d),
      (l.getCustomerManagerEducationUnits = _));
  },
  226,
);
