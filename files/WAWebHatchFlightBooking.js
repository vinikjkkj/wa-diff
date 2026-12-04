__d(
  "WAWebHatchFlightBooking",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 16,
      l = 64,
      s = 3,
      u = new Map([
        ["terms_of_service", 0],
        ["privacy_policy", 1],
        ["privacy_statement", 1],
      ]);
    function c(e) {
      var t = e.slices,
        n = t[0];
      if (
        (n == null ? void 0 : n.origin) == null ||
        t.some(function (e) {
          return e.destination == null;
        })
      )
        return t.length === 1 ? v(n) : null;
      var r = t.every(function (e, n) {
        return n === 0 || t[n - 1].destination === e.origin;
      });
      if (!r) {
        var o = t.flatMap(function (e) {
          var t = v(e);
          return t != null ? [t] : [];
        });
        return o.length > 0 ? o.join(" / ") : null;
      }
      return [n.origin]
        .concat(
          t.map(function (e) {
            return e.destination;
          }),
        )
        .join("-");
    }
    function d(e) {
      return e.slices.flatMap(function (e, t) {
        var n,
          r,
          o,
          a,
          i,
          l = (n = e.originName) != null ? n : e.origin,
          s = (r = e.destinationName) != null ? r : e.destination,
          u = l != null && s != null ? { from: l, to: s } : null;
        return u == null && e.title == null
          ? []
          : [
              {
                sliceIndex: t,
                airports: u,
                title: u == null ? e.title : null,
                departure:
                  (o =
                    (a = e.departure) != null
                      ? a
                      : (i = e.segments[0]) == null
                        ? void 0
                        : i.departure) != null
                    ? o
                    : null,
                stops: e.stops,
                stopCount: e.segments.length > 0 ? e.segments.length - 1 : null,
              },
            ];
      });
    }
    function m(e, t) {
      var n, r;
      return (n = (r = t.title) != null ? r : t.flight) != null ? n : v(e);
    }
    function p(e, t) {
      var n = m(e, t),
        r = [];
      for (var o of [t.departure, t.flight])
        o != null && o !== n && !r.includes(o) && r.push(o);
      return r.length > 0 ? r.join(" \xB7 ") : null;
    }
    function _(t) {
      var n = t.flatMap(function (e) {
        return e.segments.map(function (t) {
          var n = m(e, t);
          return { label: n, facts: R(t, n) };
        });
      });
      if (
        !n.some(function (e) {
          return e.facts.length > 0;
        })
      )
        return null;
      var r =
          n.length <= e
            ? n
            : [].concat(n.slice(0, e - 1), [
                {
                  label: null,
                  facts: n.slice(e - 1).flatMap(function (e) {
                    var t = e.facts,
                      n = e.label;
                    return [].concat(S(n), t);
                  }),
                },
              ]),
        o = r.reduce(function (e, t) {
          return e + t.facts.length;
        }, 0);
      return { sections: r, merged: n.length > e || o > l };
    }
    function f(e) {
      return e.fareRules.length > 0 || _([e]) != null;
    }
    function g(e) {
      var t = e.slices,
        n = L(t[0]);
      return n != null &&
        t.every(function (e) {
          return L(e) === n;
        })
        ? [{ route: null, rule: n }]
        : t.flatMap(function (e) {
            return e.fareRules.map(function (t) {
              return { route: v(e), rule: t };
            });
          });
    }
    function h(e) {
      var t = g(e);
      return t.length === 1 && t[0].route == null ? t[0].rule : null;
    }
    function y(e, t) {
      var n = E(e, t);
      return e.slices.flatMap(function (e) {
        return e.segments.flatMap(function (t) {
          var r = t.seats.find(function (e) {
              var t = e.passenger;
              return n(t);
            }),
            o = m(e, t);
          return r != null && o != null
            ? [{ label: o, designator: r.designator, subtitle: p(e, t) }]
            : [];
        });
      });
    }
    function C(e, t, n) {
      var r,
        o = E(e, t),
        a = e.slices.flatMap(function (e) {
          return e.segments.length === 0
            ? [{ flightLabel: v(e), quantity: null }]
            : e.segments.map(function (t) {
                var r = t.bags
                  .filter(function (e) {
                    return e.type === n && o(e.passenger);
                  })
                  .map(function (e) {
                    return e.quantity;
                  });
                return {
                  flightLabel: m(e, t),
                  quantity:
                    r.length > 0 &&
                    r.every(function (e) {
                      return e === r[0];
                    })
                      ? r[0]
                      : null,
                };
              });
        }),
        i = (r = a[0]) == null ? void 0 : r.quantity;
      return a.every(function (e) {
        return e.quantity == null;
      })
        ? []
        : i != null &&
            a.every(function (e) {
              return e.quantity === i;
            })
          ? [{ flightLabel: null, quantity: i }]
          : a;
    }
    function b(e) {
      var t = function (t) {
        var e, n;
        return (e = u.get((n = t.role) != null ? n : "")) != null ? e : u.size;
      };
      return []
        .concat(e.legalLinks)
        .sort(function (e, n) {
          return t(e) - t(n);
        })
        .slice(0, s);
    }
    function v(e) {
      return e == null
        ? null
        : e.origin != null && e.destination != null
          ? e.origin + "-" + e.destination
          : e.title;
    }
    function S(e) {
      return e != null ? [{ kind: "flight_label", value: e }] : [];
    }
    function R(e, t) {
      var n,
        r = Array.from(
          new Set(
            e.seats.map(function (e) {
              return e.designator;
            }),
          ),
        ),
        o =
          (n = e.seatsDisplay) != null ? n : r.length > 0 ? r.join(", ") : null,
        a = [
          { kind: "flight", value: e.flight !== t ? e.flight : null },
          { kind: "cabin", value: e.cabin },
          { kind: "departs", value: e.departure },
          { kind: "arrives", value: e.arrival },
          { kind: "seats", value: o },
        ].concat(
          e.included.map(function (e) {
            return { kind: "included", value: e };
          }),
          e.notIncluded.map(function (e) {
            return { kind: "not_included", value: e };
          }),
        );
      return a.flatMap(function (e) {
        var t = e.kind,
          n = e.value;
        return n != null ? [{ kind: t, value: n }] : [];
      });
    }
    function L(e) {
      return (e == null ? void 0 : e.fareRules.length) === 1
        ? e.fareRules[0]
        : null;
    }
    function E(e, t) {
      var n,
        r = (n = e.passengers[t]) == null ? void 0 : n.name,
        o =
          r != null &&
          e.passengers.filter(function (e) {
            return e.name === r;
          }).length === 1;
      return function (e) {
        return e.index != null ? e.index === t : o && e.name === r;
      };
    }
    ((i.MAX_ITINERARY_SECTIONS = e),
      (i.MAX_ITINERARY_FACTS = l),
      (i.hatchFlightRoute = c),
      (i.hatchFlightRouteRows = d),
      (i.hatchFlightSegmentLabel = m),
      (i.hatchFlightSegmentSubtitle = p),
      (i.hatchFlightItinerary = _),
      (i.hatchFlightHasDetails = f),
      (i.hatchFlightFareRuleRows = g),
      (i.hatchFlightInlineFareRule = h),
      (i.hatchFlightSeats = y),
      (i.hatchFlightBaggageAllowances = C),
      (i.hatchFlightConsentLinks = b));
  },
  66,
);
