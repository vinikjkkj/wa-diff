__d(
  "AdsPromotablePageListLoaderGAPI",
  [
    "AdsGenericFilter",
    "AdsGenericFilterField",
    "AdsGenericFilterFieldType",
    "AdsGraphAPI",
    "AdsPageFields",
    "performanceAbsoluteNow",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = null;
    function u() {
      return s;
    }
    function c(e) {
      var t = [];
      return e == null
        ? null
        : (e.searchTerm != null &&
            t.push(
              new (r("AdsGenericFilter"))(
                new (r("AdsGenericFilterField"))(
                  "name_or_id",
                  r("AdsGenericFilterFieldType").STRING,
                ),
                "CONTAIN",
                e.searchTerm,
              ),
            ),
          e.ids != null &&
            t.push(
              new (r("AdsGenericFilter"))(
                new (r("AdsGenericFilterField"))(
                  "id",
                  r("AdsGenericFilterFieldType").STRING_SET,
                ),
                "IN",
                e.ids,
              ),
            ),
          t);
    }
    function d(t) {
      var n,
        a = (e || (e = r("performanceAbsoluteNow")))(),
        l = o("AdsGraphAPI")
          .get(i.id)
          .me()
          .edge("facebook_pages")
          .get({
            fields: o("AdsPageFields").getPromotablePageTypeFields(),
            is_promotable: !0,
            filtering:
              (n = c(t)) == null
                ? void 0
                : n.map(function (e) {
                    return e.toAPI();
                  }),
            limit: r("qex")._("3010") === !0 ? 20 : 10,
          })
          .then(function (t) {
            return {
              response: t,
              duration: (e || (e = r("performanceAbsoluteNow")))() - a,
            };
          });
      return l.then(
        function (e) {
          return ((s = null), e.response);
        },
        function (e) {
          throw ((s = e), e);
        },
      );
    }
    ((l.getPagesGAPIError = u), (l.loadPages = d));
  },
  98,
);
