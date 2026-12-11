__d(
  "WAWebCustomerManagerFilterLogFields",
  [],
  function (t, n, r, o, a, i) {
    var e = [
        "lead_stage",
        "label",
        "unread",
        "acquisition_source",
        "birth_month",
        "last_message",
      ],
      l = [].concat(e, ["contact_type", "custom_field"]);
    function s(e) {
      return e === "lead_stage"
        ? { filter_type: "lead_stage" }
        : e === "label"
          ? { filter_type: "list" }
          : e === "contact_type"
            ? { filter_type: "contact_type" }
            : e === "unread"
              ? { filter_field: "unread", filter_type: "contact_type" }
              : e === "acquisition_source"
                ? { filter_field: "source", filter_type: "customer_field" }
                : e === "birth_month"
                  ? { filter_field: "birthday", filter_type: "customer_field" }
                  : e === "last_message" || e === "custom_date_range"
                    ? {
                        filter_field: "last_message_date",
                        filter_type: "customer_field",
                      }
                    : e === "custom_field"
                      ? {
                          filter_field: "custom_field",
                          filter_type: "customer_field",
                        }
                      : (function () {
                          throw Error(
                            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                              e,
                          );
                        })();
    }
    function u(t, n, r) {
      var o = c(t),
        a = function (t) {
          return t === o ? n > 0 : !m(t, o) && p(t, r);
        },
        i = [];
      for (var s of d(o)) {
        var u = p(s, r),
          f = a(s);
        (u !== f || (s === o && f)) &&
          i.push({ filterType: s, isActive: f, operation: _(u, f) });
      }
      i.length === 0 &&
        i.push({ filterType: o, isActive: !1, operation: "clear" });
      var g = r.isListView ? l : e;
      return { activeFilterCount: g.filter(a).length, changes: i };
    }
    function c(e) {
      return (function (e) {
        if (e === "custom_date_range") return "last_message";
        {
          var t = e;
          return t;
        }
      })(e);
    }
    function d(e) {
      return (function (e) {
        if (e === "lead_stage" || e === "label") return ["lead_stage", "label"];
        if (e === "contact_type" || e === "unread")
          return ["contact_type", "unread"];
        {
          var t = e;
          return [t];
        }
      })(e);
    }
    function m(e, t) {
      return d(e).includes(t);
    }
    function p(e, t) {
      var n,
        r,
        o = t.searchOptions;
      return e === "lead_stage"
        ? o.leadStages.length > 0
        : e === "label"
          ? o.labelId != null && o.leadStages.length === 0
          : e === "contact_type"
            ? t.contactType !== "all"
            : e === "unread"
              ? o.unreadOnly === !0
              : e === "last_message"
                ? o.lastMessageRange != null || o.lastMessageCustomRange != null
                : e === "acquisition_source"
                  ? o.acquisitionSource != null
                  : e === "birth_month"
                    ? o.birthMonth != null
                    : e === "custom_field"
                      ? ((n =
                          (r = o.customFieldFilters) == null
                            ? void 0
                            : r.length) != null
                          ? n
                          : 0) > 0
                      : (function () {
                          throw Error(
                            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                              e,
                          );
                        })();
    }
    function _(e, t) {
      return t ? (e ? "change" : "apply") : "clear";
    }
    ((i.loggedFilter = s), (i.describeFilterChange = u));
  },
  66,
);
