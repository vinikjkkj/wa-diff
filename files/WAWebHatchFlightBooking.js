__d(
  "WAWebHatchFlightBooking",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 16,
      l = 64,
      s = 3,
      u = "conditions_of_carriage",
      c = new Map([
        ["terms_of_service", 0],
        ["privacy_policy", 1],
        ["privacy_statement", 1],
      ]);
    function d(e) {
      var t = e.slices,
        n = t[0];
      if (
        (n == null ? void 0 : n.origin) == null ||
        t.some(function (e) {
          return e.destination == null;
        })
      )
        return t.length === 1 ? R(n) : null;
      var r = t.every(function (e, n) {
        return n === 0 || t[n - 1].destination === e.origin;
      });
      if (!r) {
        var o = t.flatMap(function (e) {
          var t = R(e);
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
    function m(e) {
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
    function p(e, t) {
      var n, r;
      return (n = (r = t.title) != null ? r : t.flight) != null ? n : R(e);
    }
    function _(e, t) {
      var n = [];
      for (var r of [e.departure, e.flight])
        r != null && r !== t && !n.includes(r) && n.push(r);
      return n.length > 0 ? n.join(" \xB7 ") : null;
    }
    function f(t) {
      var n = t.flatMap(function (e) {
        return e.segments.map(function (t) {
          var n = p(e, t);
          return { label: n, facts: k(t, n) };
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
                    return [].concat(E(n), t);
                  }),
                },
              ]),
        o = r.reduce(function (e, t) {
          return e + t.facts.length;
        }, 0);
      return { sections: r, merged: n.length > e || o > l };
    }
    function g(e) {
      return e.fareRules.length > 0 || f([e]) != null;
    }
    function h(e) {
      var t = e.slices,
        n = I(t[0]);
      return n != null &&
        t.every(function (e) {
          return I(e) === n;
        })
        ? [{ route: null, rule: n }]
        : t.flatMap(function (e) {
            return e.fareRules.map(function (t) {
              return { route: R(e), rule: t };
            });
          });
    }
    function y(e) {
      var t = h(e);
      return t.length === 1 && t[0].route == null ? t[0].rule : null;
    }
    function C(e, t) {
      var n = T(e, t);
      return e.slices.flatMap(function (e) {
        return e.segments.flatMap(function (t) {
          var r,
            o = t.seats.find(function (e) {
              var t = e.passenger;
              return n(t);
            }),
            a = (r = L(t)) != null ? r : p(e, t);
          return o != null && a != null
            ? [{ label: a, designator: o.designator, subtitle: _(t, a) }]
            : [];
        });
      });
    }
    function b(e, t, n) {
      var r,
        o = T(e, t),
        a = e.slices.flatMap(function (e) {
          return e.segments.length === 0
            ? [{ flightLabel: R(e), quantity: null }]
            : e.segments.map(function (t) {
                var r = t.bags
                  .filter(function (e) {
                    return e.type === n && o(e.passenger);
                  })
                  .map(function (e) {
                    return e.quantity;
                  });
                return {
                  flightLabel: p(e, t),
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
    function v(e) {
      var t = function (t) {
        var e, n;
        return (e = c.get((n = t.role) != null ? n : "")) != null ? e : c.size;
      };
      return []
        .concat(e.legalLinks)
        .sort(function (e, n) {
          return t(e) - t(n);
        })
        .slice(0, s);
    }
    function S(e) {
      return e.legalLinks.filter(function (e) {
        return e.role === u;
      });
    }
    function R(e) {
      return e == null
        ? null
        : e.origin != null && e.destination != null
          ? e.origin + "-" + e.destination
          : e.title;
    }
    function L(e) {
      var t = e.destinationCode,
        n = e.originCode;
      return n != null && t != null ? n + "-" + t : null;
    }
    function E(e) {
      return e != null ? [{ kind: "flight_label", value: e }] : [];
    }
    function k(e, t) {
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
          { kind: "aircraft", value: e.aircraft },
          { kind: "cabin", value: e.cabin },
          { kind: "departs", value: e.departure },
          { kind: "departure_terminal", value: e.originTerminal },
          { kind: "arrives", value: e.arrival },
          { kind: "arrival_terminal", value: e.destinationTerminal },
          { kind: "duration", value: e.duration },
          { kind: "seats", value: o },
        ].concat(
          e.notes.map(function (e) {
            return { kind: "note", value: e };
          }),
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
    function I(e) {
      return (e == null ? void 0 : e.fareRules.length) === 1
        ? e.fareRules[0]
        : null;
    }
    function T(e, t) {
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
      (i.hatchFlightRoute = d),
      (i.hatchFlightRouteRows = m),
      (i.hatchFlightSegmentLabel = p),
      (i.hatchFlightSegmentSubtitle = _),
      (i.hatchFlightItinerary = f),
      (i.hatchFlightHasDetails = g),
      (i.hatchFlightFareRuleRows = h),
      (i.hatchFlightInlineFareRule = y),
      (i.hatchFlightSeats = C),
      (i.hatchFlightBaggageAllowances = b),
      (i.hatchFlightConsentLinks = v),
      (i.hatchFlightAirlineTerms = S));
  },
  66,
);
