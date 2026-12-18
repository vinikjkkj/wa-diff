__d(
  "WAWebHatchJarvisDebug",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebBotUtils",
    "WAWebChatCollection",
    "WAWebHatchPeerInviteLocalState",
    "WAWebMsgKey",
    "WAWebMsgModel",
    "WAWebMsgType",
    "WAWebRichResponse.flow",
    "WAWebUserUtils",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u =
        "https://static.whatsapp.net/bloks_asset?cat=business_directory_icon&id=ic_apparel_xxhdpi",
      c =
        "Hey Ana, Sofia Andersson wants to connect with you here. This will let me talk and share with their Muse, Hazel. I won't share anything without your direction or approval.",
      d = [1, 2, 3, 4, 5],
      m = [
        {
          airline: "Alaska Airlines",
          bags: { carry_on: 1, checked: 0 },
          carrierDomains: ["alaskaair.com"],
          changeable: "yes",
          id: "alaska",
          price: "$212",
          refundable: "no",
          times: [
            ["7:05 AM", "9:15 AM", "2h 10m"],
            ["6:20 PM", "8:35 PM", "2h 15m"],
          ],
        },
        {
          airline: "Multiple airlines",
          bags: { carry_on: 0, checked: 0 },
          carrierDomains: ["united.com", "alaskaair.com"],
          changeable: "no",
          id: "multi",
          price: "$186",
          refundable: "no",
          times: [
            ["6:00 AM", "8:05 AM", "2h 05m"],
            ["9:40 PM", "12:00 AM", "2h 20m"],
          ],
        },
        {
          airline: "United Airlines",
          bags: { carry_on: 1, checked: 1 },
          carrierDomains: ["united.com"],
          changeable: "yes",
          id: "united",
          price: "$248",
          refundable: "yes",
          times: [
            ["10:30 AM", "12:42 PM", "2h 12m"],
            ["4:15 PM", "6:33 PM", "2h 18m"],
          ],
        },
      ],
      p = new Map([
        [
          "markdown",
          function () {
            return f(
              "# Sample heading\n\nThis is a **bold** and *italic* response with `inline code`.\n\n- First bullet\n- Second bullet\n- Third bullet",
            );
          },
        ],
        [
          "code",
          function () {
            return f(
              'Here is a Kotlin snippet:\n\n```kotlin\nfun greet(name: String): String {\n  return "Hello, $name!"\n}\n```',
            );
          },
        ],
        [
          "table",
          function () {
            return f(
              "Comparison table:\n\n| Feature | Supported | Notes |\n| --- | --- | --- |\n| Markdown | Yes | Headings, lists, bold |\n| Tables | Yes | GitHub-flavored |\n| Diagrams | No | Future work |",
            );
          },
        ],
        [
          "image",
          function () {
            return f("Here is a cat:\n\n![cat](sandbox://workspace/cat.png)", {
              "sandbox://workspace/cat.png": v("cat.png", "image/png"),
            });
          },
        ],
        [
          "image_grid",
          function () {
            return f(
              d
                .map(function (e) {
                  return (
                    "![shot " + e + "](sandbox://workspace/shot-" + e + ".png)"
                  );
                })
                .join("\n\n"),
              Object.fromEntries(
                d.map(function (e) {
                  return [
                    "sandbox://workspace/shot-" + e + ".png",
                    v("shot-" + e + ".png", "image/png"),
                  ];
                }),
              ),
            );
          },
        ],
        [
          "file",
          function () {
            return f(
              "Attached report:\n\n![report.pdf](sandbox://workspace/report.pdf)",
              {
                "sandbox://workspace/report.pdf": v(
                  "Quarterly report.pdf",
                  "application/pdf",
                ),
              },
            );
          },
        ],
        [
          "audio",
          function () {
            return f(
              "Voice clip:\n\n![voice.opus](sandbox://workspace/voice.opus)",
              {
                "sandbox://workspace/voice.opus": v("voice.opus", "audio/ogg"),
              },
            );
          },
        ],
        [
          "citations",
          function () {
            return {
              stream_event_row: {
                display_text:
                  "Per [the docs](https://example.com/docs) and [the spec](https://example.com/spec), the Jarvis renderer supports inline links.",
                event_name: "message.assistant",
                resources: [
                  S("https://example.com/docs", "Docs site"),
                  S("https://example.com/spec", "Spec page"),
                ],
              },
            };
          },
        ],
        [
          "inline_options",
          function () {
            return {
              inline_widgets: [
                {
                  data: {
                    button_style: "dotted_lines",
                    options: ["Orion", "Astro", "Muse"],
                  },
                  id: "debug-name-options",
                  kind: "option",
                },
              ],
              stream_event_row: {
                display_text: "What would you like to call me?",
                display_text_ready: !0,
                event_name: "message.assistant",
              },
            };
          },
        ],
        [
          "option_widget",
          function () {
            return g("option", {
              custom_input: { placeholder: "Type your own" },
              options: ["Book a table", "Find a recipe"],
            });
          },
        ],
        [
          "link_card",
          function () {
            return g("external_link", {
              description: "Plan your trip with day-by-day suggestions.",
              site_name: "Example Travel",
              title: "Three days in Lisbon",
              url: "https://example.com/lisbon",
            });
          },
        ],
        [
          "list",
          function () {
            return g("generic_list", {
              items: [
                {
                  data: { url: "https://example.com/a" },
                  subtitle: "Open until 10 PM",
                  title: "Cafe A",
                  type: "link",
                },
                {
                  data: { url: "https://example.com/b" },
                  subtitle: "Open until 9 PM",
                  title: "Cafe B",
                  type: "link",
                },
              ],
              title: "Cafes near you",
            });
          },
        ],
        [
          "flight",
          function () {
            return y(m.slice(0, 1));
          },
        ],
        [
          "flights",
          function () {
            return y(m);
          },
        ],
        [
          "text_with_button",
          function () {
            return g("text_with_button", {
              button: {
                label: "Open the guide",
                url: "https://example.com/guide",
              },
              text: "Your guide is ready.",
            });
          },
        ],
        [
          "pairing_accept_request",
          function () {
            return g(
              "pairing_launcher",
              {
                accepted: !1,
                action: "accept",
                body: c,
                button_label: "Connect",
                delivery_id: "debug-delivery-1",
                headline: "Connection request",
                invitation_url: "https://muse.ai/peer/accept#DebugInvite_0001",
                muse_id: "debug-peer-muse",
                muse_name: "Hazel",
                peer_muse_avatar: null,
                person_name: "Sofia Andersson",
                title: null,
                version: 1,
              },
              c + " Open WhatsApp on a newer version to connect.",
            );
          },
        ],
        [
          "unknown_kind",
          function () {
            return g(
              "not_a_real_kind",
              {},
              "Fallback text for an unknown widget.",
            );
          },
        ],
        [
          "node_card_calendar",
          function () {
            return h("calendar", {
              action: "created",
              calendar_name: "Work",
              events: [
                {
                  end_time: b(19, 0),
                  location: "Lilia",
                  start_time: b(17, 0),
                  title: "Dinner with Anku",
                },
                {
                  end_time: b(22, 0),
                  location: "Gomez",
                  start_time: b(20, 0),
                  title: "Drinks with Amy and Kit",
                },
                {
                  end_time: b(12, 0, 1),
                  location: "Castle Rock State Park",
                  start_time: b(9, 0, 1),
                  title: "Hike",
                },
              ],
            });
          },
        ],
        [
          "node_card_reminder",
          function () {
            return h("reminder", {
              action: "set",
              reminders: [
                {
                  hour: 18,
                  label: "Call the dentist",
                  minute: 0,
                  trigger_time_ms: b(18, 0),
                },
              ],
            });
          },
        ],
        [
          "node_card_clock",
          function () {
            return h(
              "clock",
              {
                action: "set",
                alarms: [
                  { days: "1,2,3,4,5", hour: 7, label: "Gym", minute: 0 },
                ],
              },
              "Alarm set on Pixel.",
            );
          },
        ],
        [
          "node_card_clock_ios",
          function () {
            return h(
              "clock",
              { action: "set", alarms: [{ hour: 7, label: "Gym", minute: 0 }] },
              "Alarm set on iPhone.",
              ["ios"],
            );
          },
        ],
        [
          "node_card_contacts",
          function () {
            return h("contacts", {
              action: "created",
              contacts: [{ name: "Alex Rivera", number: "+1 650 555 0100" }],
            });
          },
        ],
        [
          "node_card_geofence",
          function () {
            return h(
              "geofence",
              {
                address: "1 Hacker Way, Menlo Park, CA 94025",
                label: "Office",
                latitude: 37.4848,
                longitude: -122.1484,
                radius_meters: 150,
                trigger: "enter",
              },
              "Location reminder set on Pixel.",
            );
          },
        ],
        [
          "node_card_messaging",
          function () {
            return h(
              "messaging",
              {
                body: "Running 10 minutes late",
                recipients: [
                  { address: "+1 650 555 0100", contact_name: "Alex" },
                ],
              },
              "Open Muse on iPhone to send this message.",
              ["ios"],
            );
          },
        ],
        [
          "node_card_unknown",
          function () {
            return h("weather", { city: "Lisbon" });
          },
        ],
        [
          "unsupported_version",
          function () {
            return f("If you see this, the version gate failed.");
          },
        ],
      ]);
    function _(t) {
      var n;
      t === void 0 && (t = "markdown");
      var a = p.get(t);
      if (a == null)
        throw r("err")(
          '[hatchInjectJarvisReply] unknown fixture "' +
            t +
            '", expected one of: ' +
            Array.from(p.keys()).join(", "),
        );
      var i = o("WAWebChatCollection").ChatCollection.get(
        o("WAWebBotUtils").HATCH_BOT_FBID_WID,
      );
      if (i == null)
        throw r("err")("[hatchInjectJarvisReply] no Muse chat on this browser");
      var l = 'Jarvis fixture "' + t + '" (sections fallback)',
        s = {
          __typename: "XMSGGenAIUnifiedResponse",
          passthrough_payload: {
            __typename: "XMSGGenAIJarvisPayload",
            envelope_schema_version: t === "unsupported_version" ? "99" : "1",
            jarvis_envelope: (n = JSON.stringify(a())) != null ? n : "",
          },
          response_id: "debug-jarvis-" + Date.now().toString(36),
          sections: [
            {
              __typename: "GenAIUnifiedResponseSection",
              view_model: {
                __typename: "GenAISingleLayoutViewModel",
                primitive: {
                  __typename: "GenAIMarkdownTextUXPrimitive",
                  text: l,
                },
              },
            },
          ],
        },
        u = "DEBUG_JARVIS_" + Date.now().toString(36);
      return (
        i.msgs.add(
          new (o("WAWebMsgModel").Msg)({
            body: l,
            from: i.id,
            id: new (r("WAWebMsgKey"))({ fromMe: !1, id: u, remote: i.id }),
            richResponse: {
              fragments: [
                {
                  text: l,
                  type: o("WAWebRichResponse.flow").RichResponseFragmentType
                    .Text,
                },
              ],
              parseState: o("WAWebRichResponse.flow").RichResponseParseState
                .Parsed,
              type: o("WAWebRichResponse.flow").ParsedRichResponseType.Standard,
            },
            t: o("WATimeUtils").unixTime(),
            to: o("WAWebUserUtils").getMeUserOrThrow(),
            type: o("WAWebMsgType").MSG_TYPE.RICH_RESPONSE,
            unifiedResponse: s,
          }),
        ),
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[hatchInjectJarvisReply] staged ",
              "",
            ])),
          t,
        ),
        u
      );
    }
    ((_.doc =
      "Stage a Muse reply with a Jarvis envelope in the Muse chat. Args: (fixtureName?) \u2014 one of " +
      Array.from(p.keys()).join(", ") +
      "; defaults to markdown."),
      (_.paramsToExecute = ["markdown"]));
    function f(e, t) {
      return {
        file_metadata: t,
        stream_event_row: {
          display_text: e,
          display_text_ready: !0,
          event_name: "message.assistant",
        },
      };
    }
    function g(e, t, n) {
      return {
        stream_event_row: {
          display_text: "",
          event_name: "delta.presentation",
          payload: {
            data: t,
            fallback_text: n != null ? n : "Fallback text for " + e + ".",
            id: "debug-" + e,
            kind: e,
          },
        },
      };
    }
    function h(e, t, n, r) {
      return g(
        "node_card",
        {
          data: t,
          fallback_text: n,
          supported_clients: r,
          type: e,
          version: 1,
        },
        n != null ? n : "Node card",
      );
    }
    function y(e) {
      return g("generic_list", {
        items: e.map(C),
        title:
          "Here are round-trip flights from San Francisco to Seattle, Jan 9 to 11:",
      });
    }
    function C(e) {
      var t = e.carrierDomains.map(function (e) {
        return "https://www.google.com/s2/favicons?domain=" + e + "&sz=64";
      });
      return {
        data: {
          flight_data: {
            airline: e.airline,
            bags: e.bags,
            changeable: e.changeable,
            cta_text: "Book with Muse",
            flight_link: "https://example.com/flights/" + e.id,
            id: "off_debug_" + e.id,
            price: e.price,
            refundable: e.refundable,
            response_message: "Book the " + e.airline + " flight",
            slices: e.times.map(function (e, t) {
              var n = e[0],
                r = e[1],
                o = e[2];
              return {
                arrive: { short_timestamp_string: r },
                cabin: "Economy",
                depart: { short_timestamp_string: n },
                duration: o,
                from: t === 0 ? "SFO" : "SEA",
                stops: 0,
                to: t === 0 ? "SEA" : "SFO",
              };
            }),
          },
        },
        icons: t,
        image_url: t[0],
        subtitle: e.price + " \xB7 " + e.airline,
        tertiary_title: e.times
          .map(function (e, t) {
            var n = e[2];
            return (
              (t === 0 ? "SFO \u2192 SEA" : "SEA \u2192 SFO") +
              ": " +
              n +
              " \xB7 Economy"
            );
          })
          .join("\n"),
        title: e.times
          .map(function (e) {
            var t = e[0],
              n = e[1];
            return t + " \u2192 " + n;
          })
          .join("\n"),
        type: "flight",
      };
    }
    function b(e, t, n) {
      var r = new Date();
      return (
        r.setDate(r.getDate() + 1 + (n != null ? n : 0)),
        r.setHours(e, t, 0, 0),
        r.getTime()
      );
    }
    function v(e, t) {
      return { filename: e, mime_type: t, url: u };
    }
    function S(e, t) {
      return { kind: "citation", label: t, uri: e };
    }
    function R() {
      (o("WAWebHatchPeerInviteLocalState").clearHatchPeerInviteLocalState(),
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[hatchResetPeerConnect] cleared the connect intro and card states",
            ])),
        ));
    }
    R.doc =
      "Show the Muse connect intro again and reopen every connection request card on this device.";
    var L = { hatchInjectJarvisReply: _, hatchResetPeerConnect: R };
    l.default = L;
  },
  98,
);
