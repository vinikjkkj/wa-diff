__d(
  "AdsCMFilter",
  [
    "AdsCMFilterFieldConfig",
    "AdsCMFilterValuesAPIUtils",
    "AdsCMTabToFilterFieldConfig",
    "AdsCMTabUtils",
    "AdsGenericFilter",
    "AdsGenericFilterFieldConfigUtil",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
        function t(t, n, r, o, a) {
          return (
            o === void 0 && (o = {}),
            a === void 0 && (a = []),
            e.call(this, t, n, r, o, a) || this
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.toAPI = function (t) {
            if (t) {
              var e = o("AdsCMTabUtils").getManagementTabForObjectType(t);
              if (
                !o("AdsCMTabToFilterFieldConfig").isFieldValidForTab(
                  this.field,
                  e,
                )
              )
                return null;
            }
            var n = r("AdsGenericFilterFieldConfigUtil").getConfigByFieldOrNull(
                r("AdsCMFilterFieldConfig"),
                this.field,
              ),
              a = n && n.apiField ? n.apiField : this.field.name;
            return this.isComplete()
              ? {
                  field: this.prefixes.join("") + a,
                  operator: this.operator,
                  value: o("AdsCMFilterValuesAPIUtils").toAPI(this.value),
                }
              : null;
          }),
          (t.fromAPI = function (n, a) {
            var e = u(n.field, a),
              i = r(
                "AdsGenericFilterFieldConfigUtil",
              ).getConfigByDirtyFieldName(r("AdsCMFilterFieldConfig"), e),
              l = n.operator;
            if (!i || !l || n.value == null) {
              var s = new Error(
                "Trying to create filter with invalid specifications. This might indicate URL tempering or deprecated filters.",
              );
              throw (s.stack, s);
            }
            var c = r(
              "AdsGenericFilterFieldConfigUtil",
            ).convertFilterFieldToLevel(
              r("AdsCMFilterFieldConfig"),
              i.field,
              a,
            );
            return new t(c, l, o("AdsCMFilterValuesAPIUtils").fromAPI(n.value));
          }),
          t
        );
      })(r("AdsGenericFilter")),
      s = {
        campaign_group_name: {
          ADGROUP: "CAMPAIGN_GROUP_NAME",
          CAMPAIGN: "CAMPAIGN_GROUP_NAME",
        },
        campaign_name: { ADGROUP: "CAMPAIGN_NAME" },
        name: {
          ADGROUP: "ADGROUP_NAME",
          CAMPAIGN: "CAMPAIGN_NAME",
          CAMPAIGN_GROUP: "CAMPAIGN_GROUP_NAME",
        },
      };
    function u(e, t) {
      return (s[e] && t && s[e][t]) || e;
    }
    l.default = e;
  },
  98,
);
