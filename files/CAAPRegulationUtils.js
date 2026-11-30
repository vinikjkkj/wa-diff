__d(
  "CAAPRegulationUtils",
  [
    "$InternalEnum",
    "AdsBuyingTypes",
    "AdsRegionalRegulatedCategory",
    "L2TAAIUtils",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Set([(e = r("AdsRegionalRegulatedCategory")).TAIWAN_UNIVERSAL]),
      u = [e.AUSTRALIA_FINSERV, e.TAIWAN_FINSERV].filter(Boolean),
      c = u,
      d = [e.SINGAPORE_UNIVERSAL, e.TAIWAN_UNIVERSAL].filter(Boolean),
      m = [].concat(u, d);
    function p(e, t) {
      return e.name === "SAVE"
        ? [e.regulatedCategory].concat(Array.from(t))
        : null;
    }
    function _(e, t) {
      return (t != null ? t : !0) && c.includes(e);
    }
    var f = n("$InternalEnum").Mirrored(["FINSERV", "SECURITIES"]);
    function g(e, t) {
      return e.filter(function (e) {
        return t === f.FINSERV
          ? e.isFinServDeclarationRequired
          : t === f.SECURITIES
            ? e.isSecuritiesDeclarationRequired === !0
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    t,
                );
              })();
      });
    }
    function h(e) {
      return e.filter(function (e) {
        return u.includes(e);
      });
    }
    function y(e, t) {
      var n = e.filter(function (e) {
          return e.isFinServ;
        }),
        r = e.filter(function (e) {
          return e.isUniversal;
        }),
        o = (
          t
            ? n.concat(
                r.filter(function (e) {
                  return !e.isFinServ;
                }),
              )
            : r
        ).toSorted(function (e, t) {
          return e.regulationType
            .toString()
            .localeCompare(t.regulationType.toString());
        });
      return o;
    }
    function C(e, t) {
      return (
        e &&
        o("L2TAAIUtils").isSAVEandSingleRegulationIsVoluntaryVerification(t)
      );
    }
    function b(e, t, n) {
      n === void 0 && (n = !1);
      var r = e.filter(function (e) {
          return e.isFinServ;
        }),
        o = g(r, f.SECURITIES),
        a = e.filter(function (e) {
          return e.isUniversal;
        }),
        i = []
          .concat(
            t
              ? r.filter(function (e) {
                  return !o.includes(e);
                })
              : [],
            n ? o : [],
            a,
          )
          .filter(function (e) {
            return !t || s.has(e.regulationType) === !1;
          })
          .toSorted(function (e, t) {
            return e.regulationType
              .toString()
              .localeCompare(t.regulationType.toString());
          });
      return i;
    }
    function v(e) {
      var t,
        n = r("gkx")("28661");
      return JSON.stringify({
        geo_locations: e.geo_locations,
        excluded_geo_locations: e.excluded_geo_locations,
        place_page_set_ids:
          n && (t = e.place_page_set_ids) != null ? t : void 0,
      });
    }
    function S(e, t) {
      return t &&
        e.length === 1 &&
        e[0].campaignGroup.buying_type === r("AdsBuyingTypes").RESERVED
        ? [{ ad_target_spec_json: v(t), campaign_id: e[0].campaign.id }]
        : e.map(function (e) {
            return {
              ad_target_spec_json: v(e.campaign.targeting),
              campaign_id: e.campaign.id,
            };
          });
    }
    function R(e, t, n) {
      return t === "ENFORCEMENT" && n != null ? n : e;
    }
    ((l.CAAP_FINSERV_REGULATORY_REGIONS = u),
      (l.FINSERV_SELF_DECLARATION_REGULATIONS = c),
      (l.CAAP_UNIVERSAL_REGULATORY_REGIONS = d),
      (l.CAAP_ALL_REGULATORY_REGIONS = m),
      (l.getLaunchpadRegulatedCategoriesForRow = p),
      (l.isFinServDeclarationRequiredFor = _),
      (l.CategoryDeclaration = f),
      (l.getSelfDeclarationRegulations = g),
      (l.getCAAPFinservRegulations = h),
      (l.getCAAPDisplayedRegulations = y),
      (l.shouldSkipRegulatedCategoryCrossCheck = C),
      (l.getDisplayedRegulations = b),
      (l.getLocationAdTargetSpecJSON = v),
      (l.getCampaignIDTargetGeoLocationsSpec = S),
      (l.getMixedGeoRegulatedISOCodes = R));
  },
  98,
);
