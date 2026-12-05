__d(
  "WAWebCustomerManagerEducationUnits",
  [
    "WAWebCustomerManagerEducationVideos",
    "WAWebCustomerManagerGating",
    "bx",
    "cr:18128",
    "fbs",
    "once",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "https://faq.whatsapp.com/1500187031836082",
      s = "https://faq.whatsapp.com/1224599223229626",
      u = "https://faq.whatsapp.com/1444768304408124",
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
      return [g()].concat(h()).filter(Boolean);
    }
    function g() {
      var t = o(
        "WAWebCustomerManagerEducationVideos",
      ).getCustomerManagerEducationVideoUrl("getting_started");
      if (t == null) return null;
      var n = r("bx").getURL(r("bx")("111359"));
      return {
        body: r("fbs")._(/*BTDS*/ "").toString(),
        ctaLabel: b(),
        ctaUrl: e,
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
      return y().map(C).filter(Boolean);
    }
    function y() {
      var e, t;
      return [
        {
          body: (e = r("fbs"))._(/*BTDS*/ "").toString(),
          id: c,
          thumbnailUrl: (t = r("bx")).getURL(t("13644")),
          title: e._(/*BTDS*/ "").toString(),
          url: s,
        },
        {
          body: e._(/*BTDS*/ "").toString(),
          id: d,
          thumbnailUrl: t.getURL(t("13641")),
          title: e._(/*BTDS*/ "").toString(),
          url: u,
        },
      ];
    }
    function C(e) {
      return e.url == null
        ? null
        : {
            body: e.body,
            ctaLabel: b(),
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
    function b() {
      return r("fbs")._(/*BTDS*/ "").toString();
    }
    ((l.IMPORTING_CONTACTS_UNIT_ID = c),
      (l.CUSTOMER_PROFILES_UNIT_ID = d),
      (l.getCustomerManagerEducationUnits = _));
  },
  226,
);
