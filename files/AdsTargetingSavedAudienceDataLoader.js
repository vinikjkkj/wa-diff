__d(
  "AdsTargetingSavedAudienceDataLoader",
  [
    "AdsAccountStore",
    "AdsAdvantageAudienceSavedAudienceGKUtils",
    "AdsGraphAPI",
    "AdsSavedAudienceSavedAudienceBatchCreatedDataAction",
    "GraphAPIFieldUtils",
    "GraphSort",
    "Promise",
    "adsCreateSelector",
    "adsProductAudienceSpecsTargetingWithoutProductAudience",
    "gkx",
    "isValidID",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (e || (e = n("Promise"))).resolve(new Map()),
      u = [
        "id",
        "name",
        "approximate_count",
        "approximate_count_64bit",
        "approximate_count_lower_bound",
        "approximate_count_upper_bound",
        "is_sharing_agreement_needed",
        "targeting",
        "permission_for_actions",
        "targeting_status",
        "operation_status",
        "delete_time",
        "time_created",
        "time_updated",
        o("GraphAPIFieldUtils").getFieldWithSubfields("adsets", [
          "id",
          "name",
          "end_time",
          "start_time",
          "delivery_info",
        ]),
        o("GraphAPIFieldUtils").getFieldWithSubfields("study", ["id"]),
      ],
      c = r("adsCreateSelector")(
        [r("AdsAccountStore").getSelectedAccount],
        function (t) {
          return r("gkx")("3445");
        },
        { name: i.id + ".reduceSearchSavedAudiencesLimit" },
      );
    function d(e, t) {
      var n = c() ? 5 : 100,
        a = [
          "id",
          "name",
          "targeting",
          "approximate_count_64bit",
          "approximate_count_lower_bound",
          "approximate_count_upper_bound",
          "is_sharing_agreement_needed",
          "permission_for_actions",
          "targeting_status",
          "operation_status",
          "delete_time",
          "study",
        ];
      return (
        o(
          "AdsAdvantageAudienceSavedAudienceGKUtils",
        ).isAdvantageAudienceSavedAudienceGKEnabled()
          ? (a.push("advantage_audience_status"), a.push(y()))
          : a.push("sentence_lines"),
        o("AdsGraphAPI")
          .get(i.id)
          .adaccount(e)
          .edge("saved_audiences")
          .declareOnly()
          .get({
            limit: n,
            fields: a,
            filtering:
              t === ""
                ? null
                : [{ field: "name", operator: "CONTAIN", value: t }],
            sort: "time_created" + r("GraphSort").DESC,
          })
      );
    }
    function m(e, t) {
      return d(e, t).go();
    }
    function p(e) {
      return r("isValidID")(e)
        ? o("AdsGraphAPI")
            .get(i.id)
            .object("saved_audience", e)
            .batched()
            .get({ date_format: "U", fields: h() })
        : s;
    }
    function _(t) {
      var o = t.filter(r("isValidID")),
        a = r("gkx")("21297");
      if (a) {
        for (var i = [], l = 5, s = 0; s < t.length; s += l)
          i.push(o.slice(s, s + l));
        return (e || (e = n("Promise")))
          .all(
            i.map(function (e) {
              return f(e).go();
            }),
          )
          .then(function (e) {
            return e.reduce(function (e, t) {
              return babelHelpers.extends({}, e, t);
            }, {});
          });
      }
      return f(o).go();
    }
    function f(e) {
      return o("AdsGraphAPI")
        .get(i.id)
        .objects("saved_audience", e)
        .declareOnly()
        .get({ date_format: "U", fields: h() });
    }
    function g(e, t, n) {
      var a = r("adsProductAudienceSpecsTargetingWithoutProductAudience")(n);
      return o("AdsGraphAPI")
        .get(i.id)
        .adaccount(e)
        .edge("saved_audiences")
        .batched()
        .post({ name: t, targeting: a })
        .then(function (t) {
          var n = new Map();
          return (
            n.set(t.id, { id: t.id, accountID: e }),
            r("AdsSavedAudienceSavedAudienceBatchCreatedDataAction").dispatch(
              { savedAudiences: n },
              {
                line: "203",
                module: "AdsTargetingSavedAudienceDataLoader.js",
                moduleID: i.id,
              },
            ),
            t
          );
        });
    }
    function h() {
      var e = [].concat(u);
      return (
        o(
          "AdsAdvantageAudienceSavedAudienceGKUtils",
        ).isAdvantageAudienceSavedAudienceGKEnabled()
          ? (e.push("advantage_audience_status"), e.push(y()))
          : e.push("sentence_lines"),
        e
      );
    }
    function y() {
      return o("GraphAPIFieldUtils").getFieldWithParameterizedSubfields(
        "sentence_lines",
        { discard_enabled_advantage_audience: !0, keyed_sentences: !0 },
      );
    }
    ((l.buildSearchSavedAudiencesForAccountRequest = d),
      (l.searchSavedAudiencesForAccount = m),
      (l.loadSavedAudienceByID = p),
      (l.loadSavedAudiencesByID = _),
      (l.buildLoadSavedAudiencesByIDRequest = f),
      (l.createSavedAudience = g),
      (l.buildAdvantageAudienceSentenceLinesField = y));
  },
  98,
);
