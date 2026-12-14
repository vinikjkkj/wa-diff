__d(
  "WAWebHatchFlightBooking",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = ["sliceIndex"],
      l = 16,
      s = 64,
      u = 3,
      c = "conditions_of_carriage",
      d = new Map([
        ["terms_of_service", 0],
        ["privacy_policy", 1],
        ["privacy_statement", 1],
      ]);
    function m(e) {
      var t = e.slices,
        n = t[0];
      if (
        (n == null ? void 0 : n.origin) == null ||
        t.some(function (e) {
          return e.destination == null;
        })
      )
        return t.length === 1 ? L(n) : null;
      var r = t.every(function (e, n) {
        return n === 0 || t[n - 1].destination === e.origin;
      });
      if (!r) {
        var o = t.flatMap(function (e) {
          var t = L(e);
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
    function p(e) {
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
    function _(e, t) {
      var n, r;
      return (n = (r = t.title) != null ? r : t.flight) != null ? n : L(e);
    }
    function f(e, t) {
      var n = [];
      for (var r of [e.departure, e.flight])
        r != null && r !== t && !n.includes(r) && n.push(r);
      return n.length > 0 ? n.join(" \xB7 ") : null;
    }
    function g(e) {
      var t = e.flatMap(function (e, t) {
        return e.segments.map(function (n) {
          var r = _(e, n);
          return { sliceIndex: t, label: r, facts: D(n, r) };
        });
      });
      if (
        !t.some(function (e) {
          return e.facts.length > 0;
        })
      )
        return null;
      var n =
          t.length <= l
            ? t
            : [].concat(t.slice(0, l - 1), [
                {
                  sliceIndex: e.length - 1,
                  label: null,
                  facts: t.slice(l - 1).flatMap(function (e) {
                    var t = e.facts,
                      n = e.label;
                    return [].concat(T(n), t);
                  }),
                },
              ]),
        r = n.reduce(function (e, t) {
          return e + t.facts.length;
        }, 0);
      return { sections: k(e, n), merged: t.length > l || r > s };
    }
    function h(e) {
      return e.fareRules.length > 0 || g([e]) != null;
    }
    function y(e) {
      var t = e.slices,
        n = x(t[0]);
      return n != null &&
        t.every(function (e) {
          return x(e) === n;
        })
        ? [{ route: null, rule: n }]
        : t.flatMap(function (e) {
            return e.fareRules.map(function (t) {
              return { route: L(e), rule: t };
            });
          });
    }
    function C(e) {
      var t = y(e);
      return t.length === 1 && t[0].route == null ? t[0].rule : null;
    }
    function b(e, t) {
      var n = $(e, t);
      return e.slices.flatMap(function (e) {
        return e.segments.flatMap(function (t) {
          var r,
            o = t.seats.find(function (e) {
              var t = e.passenger;
              return n(t);
            }),
            a = (r = E(t)) != null ? r : _(e, t);
          return o != null && a != null
            ? [{ label: a, designator: o.designator, subtitle: f(t, a) }]
            : [];
        });
      });
    }
    function v(e, t, n) {
      var r,
        o = $(e, t),
        a = e.slices.flatMap(function (e) {
          return e.segments.length === 0
            ? [{ flightLabel: L(e), quantity: null }]
            : e.segments.map(function (t) {
                var r = t.bags
                  .filter(function (e) {
                    return e.type === n && o(e.passenger);
                  })
                  .map(function (e) {
                    return e.quantity;
                  });
                return {
                  flightLabel: _(e, t),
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
    function S(e) {
      var t = function (t) {
        var e, n;
        return (e = d.get((n = t.role) != null ? n : "")) != null ? e : d.size;
      };
      return []
        .concat(e.legalLinks)
        .sort(function (e, n) {
          return t(e) - t(n);
        })
        .slice(0, u);
    }
    function R(e) {
      return e.legalLinks.filter(function (e) {
        return e.role === c;
      });
    }
    function L(e) {
      return e == null
        ? null
        : e.origin != null && e.destination != null
          ? e.origin + "-" + e.destination
          : e.title;
    }
    function E(e) {
      var t = e.destinationCode,
        n = e.originCode;
      return n != null && t != null ? n + "-" + t : null;
    }
    function k(t, n) {
      var r = t.length > 1,
        o = [],
        a = 0;
      for (var i of n) {
        for (
          var l = i.sliceIndex,
            s = babelHelpers.objectWithoutPropertiesLoose(i, e);
          a <= l;
        )
          (o.push.apply(o, I(t[a], r)), a++);
        o.push(s);
      }
      return [].concat(
        o,
        t.slice(a).flatMap(function (e) {
          return I(e, r);
        }),
      );
    }
    function I(e, t) {
      var n = e.subtitle;
      return n != null
        ? [
            {
              label: t ? L(e) : null,
              facts: [{ kind: "leg_summary", value: n }],
            },
          ]
        : [];
    }
    function T(e) {
      return e != null ? [{ kind: "flight_label", value: e }] : [];
    }
    function D(e, t) {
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
    function x(e) {
      return (e == null ? void 0 : e.fareRules.length) === 1
        ? e.fareRules[0]
        : null;
    }
    function $(e, t) {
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
    ((i.MAX_ITINERARY_SECTIONS = l),
      (i.MAX_ITINERARY_FACTS = s),
      (i.hatchFlightRoute = m),
      (i.hatchFlightRouteRows = p),
      (i.hatchFlightSegmentLabel = _),
      (i.hatchFlightSegmentSubtitle = f),
      (i.hatchFlightItinerary = g),
      (i.hatchFlightHasDetails = h),
      (i.hatchFlightFareRuleRows = y),
      (i.hatchFlightInlineFareRule = C),
      (i.hatchFlightSeats = b),
      (i.hatchFlightBaggageAllowances = v),
      (i.hatchFlightConsentLinks = S),
      (i.hatchFlightAirlineTerms = R));
  },
  66,
);
