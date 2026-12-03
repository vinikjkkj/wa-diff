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
      c = r("once")(p),
      d = [];
    function m() {
      var e =
        n("cr:18128") == null
          ? void 0
          : n("cr:18128").getCustomerManagerEducationUnitsOverride();
      return e != null
        ? e
        : o("WAWebCustomerManagerGating").customerManagerEducationEnabled()
          ? c()
          : d;
    }
    function p() {
      return [_()].concat(f()).filter(Boolean);
    }
    function _() {
      var t = o(
        "WAWebCustomerManagerEducationVideos",
      ).getCustomerManagerEducationVideoUrl("getting_started");
      if (t == null) return null;
      var n = r("bx").getURL(r("bx")("111359"));
      return {
        body: r("fbs")._(/*BTDS*/ "").toString(),
        ctaLabel: y(),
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
    function f() {
      return g().map(h).filter(Boolean);
    }
    function g() {
      var e, t;
      return [
        {
          body: (e = r("fbs"))._(/*BTDS*/ "").toString(),
          id: "cm_education_importing_contacts",
          imageUrl: (t = r("bx")).getURL(t("13644")),
          title: e._(/*BTDS*/ "").toString(),
          url: s,
        },
        {
          body: e._(/*BTDS*/ "").toString(),
          id: "cm_education_customer_profiles",
          imageUrl: t.getURL(t("13641")),
          title: e._(/*BTDS*/ "").toString(),
          url: u,
        },
      ];
    }
    function h(e) {
      return e.url == null
        ? null
        : {
            body: e.body,
            ctaLabel: y(),
            ctaUrl: e.url,
            durationSeconds: null,
            id: e.id,
            mediaType: "image",
            mediaUrl: e.imageUrl,
            posterUrl: null,
            thumbnailUrl: e.imageUrl,
            title: e.title,
          };
    }
    function y() {
      return r("fbs")._(/*BTDS*/ "").toString();
    }
    l.getCustomerManagerEducationUnits = m;
  },
  226,
);
