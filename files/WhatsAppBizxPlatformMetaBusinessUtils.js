__d(
  "WhatsAppBizxPlatformMetaBusinessUtils",
  ["FBLogger", "WhatsAppBizxPlatformComponentFbts", "err"],
  function (t, n, r, o, a, i, l) {
    var e = function (t) {
        var e = t.accessibleBusinesses,
          n = t.businessId;
        if (e && n != null) {
          var r;
          return (r = e.find(function (e) {
            var t = e.id;
            return t === String(n);
          })) == null
            ? void 0
            : r.name;
        }
      },
      s = function (t) {
        var e,
          n,
          r = t.accessibleBusinesses,
          o = t.businessId;
        return o == null
          ? null
          : (e =
                r == null ||
                (n = r.find(function (e) {
                  var t = e.id;
                  return t === String(o);
                })) == null
                  ? void 0
                  : n.id) != null
            ? e
            : null;
      },
      u = function (t) {
        var e = t.accessibleBusinesses,
          n = t.businessName;
        if (e) {
          var r;
          return (r = e.find(function (e) {
            var t = e.name;
            return t === n;
          })) == null
            ? void 0
            : r.id;
        }
      },
      c = function (t) {
        var e = t.accessibleBusinesses,
          n = t.businessId;
        if (e && n != null) {
          var r;
          return (r = e.find(function (e) {
            var t = e.id;
            return t === String(n);
          })) == null
            ? void 0
            : r.profilePictureURL;
        }
      };
    function d(e, t, n) {
      var a = [t ? "partner_pma_creation" : null, n ? "bps" : null]
        .filter(Boolean)
        .join(",");
      return (
        r("FBLogger")("whatsapp_business_onboarding")
          .catching(
            r("err")(
              "Selected business CoEx gate evaluation is missing: business_id=%s, missing=%s",
              e != null ? String(e) : "unknown",
              a,
            ),
          )
          .warn("Selected business CoEx gate evaluation is missing"),
        r("err")(
          o(
            "WhatsAppBizxPlatformComponentFbts",
          ).coexPartnerPMAEvaluationMissingErrorMessage(),
        )
      );
    }
    ((l.getBusinessName = e),
      (l.getAccessibleBusinessID = s),
      (l.getBusinessID = u),
      (l.getBusinessImage = c),
      (l.reportCoexPartnerPMAEvaluationMissing = d));
  },
  98,
);
