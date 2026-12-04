__d(
  "WAWebMdDebugDeviceList",
  [
    "WAWebBox.react",
    "WAWebDebug",
    "WAWebMdDebugSettingStyles",
    "WAWebMdDebugSettingTitle",
    "WAWebSchemaDeviceList",
    "WDSButton.react",
    "WDSText.react",
    "WDSVars.stylex",
    "gkx",
    "react",
    "stylex",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react")),
      c = s.useState,
      d = new Map([
        ["ts", "timestamp"],
        ["expected_ts", "expectedTs"],
        ["expected_ts_update_ts", "expectedTsUpdateTs"],
        ["expected_ts_last_device_job_ts", "expectedTsLastDeviceJobTs"],
      ]);
    function m() {
      var t = c(""),
        n = t[0],
        a = t[1],
        i = c(!1),
        l = i[0],
        s = i[1],
        m = c(new Map()),
        _ = m[0],
        f = m[1],
        g = c(new Map()),
        h = g[0],
        y = g[1];
      function C(e) {
        e != null &&
          e.length > 0 &&
          o("WAWebSchemaDeviceList")
            .getDeviceListTable()
            .get(e)
            .then(function (e) {
              if (e == null) {
                s(!1);
                return;
              }
              s(!0);
              var t = new Map(_);
              (Array.from(d).forEach(function (n) {
                var r = n[0],
                  o = n[1],
                  a = e[o];
                a != null && t.set(r, a);
              }),
                f(t));
            });
      }
      function b(e) {
        (a(e), C(e));
      }
      function v(e, t) {
        var n = new Map(h);
        (t == null || t.length === 0 ? n.delete(e) : n.set(e, Number(t)), y(n));
      }
      function S() {
        var e = Object.fromEntries(
          new Map(
            Array.from(h, function (e) {
              var t = e[0],
                n = e[1];
              return [d.get(t), n];
            }),
          ),
        );
        r("gkx")("16539") &&
          r("WAWebDebug")
            .setDeviceListEntry(n, e)
            .then(function () {
              (y(new Map()), C(n));
            });
      }
      var R = u.jsx("form", {
          children: u.jsx("table", {
            style: {
              width: "50%",
              marginBottom: o("WDSVars.stylex").WDSVars.spacingSingle,
            },
            children: u.jsxs("tbody", {
              children: [
                u.jsxs("tr", {
                  children: [
                    u.jsx("td", { children: "User ID" }),
                    u.jsx("td", {
                      children: u.jsx(
                        "input",
                        babelHelpers.extends(
                          {},
                          (e || (e = r("stylex"))).props(
                            o("WAWebMdDebugSettingStyles").styles.input,
                            o("WAWebMdDebugSettingStyles").styles
                              .deviceListInput,
                          ),
                          {
                            value: n,
                            placeholder: "12015559607",
                            onChange: function (t) {
                              return b(t.target.value);
                            },
                          },
                        ),
                      ),
                    }),
                  ],
                }),
                Array.from(d, function (t) {
                  var n,
                    a,
                    i = t[0],
                    l = t[1];
                  return u.jsxs(
                    "tr",
                    {
                      children: [
                        u.jsx("td", { children: i }),
                        u.jsx("td", {
                          children: u.jsx(
                            "input",
                            babelHelpers.extends(
                              {},
                              (e || (e = r("stylex"))).props(
                                o("WAWebMdDebugSettingStyles").styles.input,
                                o("WAWebMdDebugSettingStyles").styles
                                  .deviceListInput,
                              ),
                              {
                                type: "number",
                                placeholder: (n = _.get(i)) != null ? n : "",
                                value: (a = h.get(i)) != null ? a : "",
                                onChange: function (t) {
                                  return v(i, t.target.value);
                                },
                              },
                            ),
                          ),
                        }),
                      ],
                    },
                    i,
                  );
                }),
              ],
            }),
          }),
        }),
        L = h.size > 0,
        E = u.jsx(r("WDSButton.react"), {
          disabled: !(l && L),
          label: "Save",
          onPress: S,
          variant: "filled",
        });
      return u.jsxs(
        "div",
        babelHelpers.extends(
          {},
          e.props(o("WAWebMdDebugSettingStyles").styles.settingItem),
          {
            children: [
              u.jsx(r("WAWebMdDebugSettingTitle"), { title: "Device List" }),
              u.jsxs("div", {
                style: {
                  marginBottom: o("WDSVars.stylex").WDSVars.spacingSingle,
                },
                children: [
                  u.jsx(r("WAWebBox.react"), {
                    children: u.jsx(r("WDSText.react"), {
                      type: "Body2",
                      colorName: "contentDeemphasized",
                      children:
                        "To view all device list entries, navigate to [browser dev tools > Application > IndexedDB > model-storage > device-list].",
                    }),
                  }),
                  u.jsx(r("WAWebBox.react"), {
                    children: u.jsx(r("WDSText.react"), {
                      type: "Body2",
                      colorName: "contentDeemphasized",
                      children:
                        "Use the tool below to edit an entry. Existing fields in the table will be populated when a valid user ID has been set.",
                    }),
                  }),
                ],
              }),
              R,
              E,
            ],
          },
        ),
      );
    }
    m.displayName = m.name + " [from " + i.id + "]";
    function p(e, t) {}
    l.default = m;
  },
  98,
);
