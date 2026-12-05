__d(
  "LexicalDevtoolsCore.dev",
  [
    "Lexical",
    "LexicalHtml",
    "LexicalLink",
    "LexicalMark",
    "LexicalTable",
    "react",
  ],
  function $module_LexicalDevtoolsCore_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";
    var _require_closure_react;

    var react =
      _require_closure_react || (_require_closure_react = require("react"));
    var jsxRuntime = _require_closure_react;

    var NON_SINGLE_WIDTH_CHARS_REPLACEMENT = Object.freeze({
      "\t": "\\t",
      "\n": "\\n",
    });

    function createNonSingleWidthCharsRegExp() {
      return new RegExp(
        Object.keys(NON_SINGLE_WIDTH_CHARS_REPLACEMENT).join("|"),
        "g",
      );
    }
    var NON_SINGLE_WIDTH_CHARS_REGEX = createNonSingleWidthCharsRegExp();
    var SYMBOLS = Object.freeze({
      ancestorHasNextSibling: "|",
      ancestorIsLastChild: " ",
      hasNextSibling: "├",
      isLastChild: "└",
      selectedChar: "^",
      selectedLine: ">",
    });
    var FORMAT_PREDICATES = [
      function (node) {
        return node.hasFormat("bold") && "Bold";
      },
      function (node) {
        return node.hasFormat("code") && "Code";
      },
      function (node) {
        return node.hasFormat("italic") && "Italic";
      },
      function (node) {
        return node.hasFormat("strikethrough") && "Strikethrough";
      },
      function (node) {
        return node.hasFormat("subscript") && "Subscript";
      },
      function (node) {
        return node.hasFormat("superscript") && "Superscript";
      },
      function (node) {
        return node.hasFormat("underline") && "Underline";
      },
      function (node) {
        return node.hasFormat("highlight") && "Highlight";
      },
    ];
    var FORMAT_PREDICATES_PARAGRAPH = [
      function (node) {
        return node.hasTextFormat("bold") && "Bold";
      },
      function (node) {
        return node.hasTextFormat("code") && "Code";
      },
      function (node) {
        return node.hasTextFormat("italic") && "Italic";
      },
      function (node) {
        return node.hasTextFormat("strikethrough") && "Strikethrough";
      },
      function (node) {
        return node.hasTextFormat("subscript") && "Subscript";
      },
      function (node) {
        return node.hasTextFormat("superscript") && "Superscript";
      },
      function (node) {
        return node.hasTextFormat("underline") && "Underline";
      },
      function (node) {
        return node.hasTextFormat("highlight") && "Highlight";
      },
    ];
    var DETAIL_PREDICATES = [
      function (node) {
        return node.isDirectionless() && "Directionless";
      },
      function (node) {
        return node.isUnmergeable() && "Unmergeable";
      },
    ];
    var MODE_PREDICATES = [
      function (node) {
        return node.isToken() && "Token";
      },
      function (node) {
        return node.isSegmented() && "Segmented";
      },
    ];
    function generateContent(
      editor,
      commandsLog,
      exportDOM,
      customPrintNode,
      obfuscateText,
    ) {
      if (obfuscateText === void 0) {
        obfuscateText = false;
      }
      var editorState = editor.getEditorState();
      var editorConfig = editor._config;
      var compositionKey = editor._compositionKey;
      var editable = editor._editable;
      if (exportDOM) {
        var htmlString = "";
        editorState.read(
          function () {
            htmlString = printPrettyHTML(
              require("LexicalHtml").$generateHtmlFromNodes(editor),
            );
          },
          {
            editor: editor,
          },
        );
        return htmlString;
      }
      var res = " root\n";
      var selectionString = editorState.read(
        function () {
          var selection = require("Lexical").$getSelection();
          $visitTree(
            require("Lexical").$getRoot(),
            function (node, indent, slotName) {
              var nodeKey = node.getKey();
              var nodeKeyDisplay = "(" + nodeKey + ")";
              var typeDisplay = node.getType() || "";
              var isSelected = node.isSelected();
              var slotPrefix =
                slotName !== undefined ? "[slot: " + slotName + "] " : "";
              var slotMeta = $slotValueMetaSuffix(node, slotName);
              res +=
                (isSelected ? SYMBOLS.selectedLine : " ") +
                " " +
                indent.join(" ") +
                " " +
                nodeKeyDisplay +
                " " +
                slotPrefix +
                typeDisplay +
                slotMeta +
                " " +
                printNode(node, customPrintNode, obfuscateText) +
                "\n";
              res += $printSelectedCharsLine({
                indent: indent,
                isSelected: isSelected,
                node: node,
                nodeKeyDisplay: nodeKeyDisplay,
                selection: selection,
                typeDisplay: typeDisplay,
              });
            },
          );
          return selection === null
            ? ": null"
            : require("Lexical").$isRangeSelection(selection)
              ? $printRangeSelection(selection)
              : require("LexicalTable").$isTableSelection(selection)
                ? printTableSelection(selection)
                : printNodeSelection(selection);
        },
        {
          editor: editor,
        },
      );
      res += "\n selection" + selectionString;
      res += "\n\n commands:";
      if (commandsLog.length) {
        for (var _ref2 of commandsLog) {
          var index = _ref2.index;
          var type = _ref2.type;
          var payload = _ref2.payload;
          res +=
            "\n  \u2514 " +
            index +
            ". { type: " +
            type +
            ", payload: " +
            (payload instanceof Event ? payload.constructor.name : payload) +
            " }";
        }
      } else {
        res += "\n  └ None dispatched.";
      }
      var version = editor.constructor.version;
      res += "\n\n editor" + (version ? " (v" + version + ")" : "") + ":";
      res += "\n  \u2514 namespace " + editorConfig.namespace;
      if (compositionKey !== null) {
        res += "\n  \u2514 compositionKey " + compositionKey;
      }
      res += "\n  \u2514 editable " + String(editable);
      return res;
    }
    function $printRangeSelection(selection) {
      var res = "";
      var formatText = printFormatProperties(selection);
      var anchorSlot = $resolveSlotContext(selection.anchor.getNode());
      var slotSuffix =
        anchorSlot !== null
          ? ' (in slot "' +
            anchorSlot.name +
            '" of ' +
            anchorSlot.host.getType() +
            " { key: " +
            anchorSlot.host.getKey() +
            " })"
          : "";
      res +=
        ": range" +
        slotSuffix +
        " " +
        (formatText !== "" ? "{ " + formatText + " }" : "") +
        " " +
        (selection.style !== "" ? "{ style: " + selection.style + " } " : "");
      var anchor = selection.anchor;
      var focus = selection.focus;
      var anchorOffset = anchor.offset;
      var focusOffset = focus.offset;
      res +=
        "\n  \u251C anchor { key: " +
        anchor.key +
        ", offset: " +
        (anchorOffset === null ? "null" : anchorOffset) +
        ", type: " +
        anchor.type +
        " }";
      res +=
        "\n  \u2514 focus { key: " +
        focus.key +
        ", offset: " +
        (focusOffset === null ? "null" : focusOffset) +
        ", type: " +
        focus.type +
        " }";
      return res;
    }

    function $resolveSlotContext(node) {
      var cursor = node;
      while (cursor !== null) {
        var _cursor$getParent;
        var slotName = require("Lexical").$getSlotNameWithinHost(cursor);
        if (slotName !== null) {
          var host = require("Lexical").$getSlotHost(cursor);
          if (host !== null) {
            return {
              host: host,
              name: slotName,
            };
          }
        }
        cursor =
          (_cursor$getParent = cursor.getParent()) != null
            ? _cursor$getParent
            : require("Lexical").$getSlotHost(cursor);
      }
      return null;
    }

    function $slotValueMetaSuffix(node, slotName) {
      if (slotName === undefined) {
        return "";
      }
      if (require("Lexical").$isElementNode(node) && node.isShadowRoot()) {
        return " [shadow-root]";
      }
      if (require("Lexical").$isDecoratorNode(node) && !node.isInline()) {
        return " [atomic decorator]";
      }
      return "";
    }
    function printNodeSelection(selection) {
      if (!require("Lexical").$isNodeSelection(selection)) {
        return "";
      }
      return (
        ": node\n  \u2514 [" + Array.from(selection._nodes).join(", ") + "]"
      );
    }
    function printTableSelection(selection) {
      return (
        ": table\n  \u2514 { table: " +
        selection.tableKey +
        ", anchorCell: " +
        selection.anchor.key +
        ", focusCell: " +
        selection.focus.key +
        " }"
      );
    }
    function $visitTree(currentNode, visitor, indent) {
      if (indent === void 0) {
        indent = [];
      }

      var slotEntries = [];
      for (var slotName of require("Lexical").$getSlotNames(currentNode)) {
        var slotNode = require("Lexical").$getSlot(currentNode, slotName);
        if (slotNode !== null) {
          slotEntries.push([slotName, slotNode]);
        }
      }
      var childNodes = require("Lexical").$isElementNode(currentNode)
        ? currentNode.getChildren()
        : [];
      var totalCount = slotEntries.length + childNodes.length;
      var i = 0;
      for (var _ref4 of slotEntries) {
        var _slotName = _ref4[0];
        var _slotNode = _ref4[1];
        var isLast = i === totalCount - 1;
        visitor(
          _slotNode,
          indent.concat(isLast ? SYMBOLS.isLastChild : SYMBOLS.hasNextSibling),
          _slotName,
        );
        if (
          require("Lexical").$isElementNode(_slotNode) ||
          require("Lexical").$isDecoratorNode(_slotNode)
        ) {
          $visitTree(
            _slotNode,
            visitor,
            indent.concat(
              isLast
                ? SYMBOLS.ancestorIsLastChild
                : SYMBOLS.ancestorHasNextSibling,
            ),
          );
        }
        i++;
      }
      for (var childNode of childNodes) {
        var _isLast = i === totalCount - 1;
        visitor(
          childNode,
          indent.concat(_isLast ? SYMBOLS.isLastChild : SYMBOLS.hasNextSibling),
        );

        if (
          require("Lexical").$isElementNode(childNode) ||
          require("Lexical").$isDecoratorNode(childNode)
        ) {
          $visitTree(
            childNode,
            visitor,
            indent.concat(
              _isLast
                ? SYMBOLS.ancestorIsLastChild
                : SYMBOLS.ancestorHasNextSibling,
            ),
          );
        }
        i++;
      }
    }
    function normalize(text, obfuscateText) {
      if (obfuscateText === void 0) {
        obfuscateText = false;
      }
      var textToPrint = Object.entries(
        NON_SINGLE_WIDTH_CHARS_REPLACEMENT,
      ).reduce(function (acc, _ref5) {
        var key = _ref5[0],
          value = _ref5[1];
        return acc.replace(new RegExp(key, "g"), String(value));
      }, text);
      if (obfuscateText) {
        return textToPrint.replace(/[^\s]/g, "*");
      }
      return textToPrint;
    }
    function printNode(node, customPrintNode, obfuscateText) {
      if (obfuscateText === void 0) {
        obfuscateText = false;
      }
      var customPrint = customPrintNode
        ? customPrintNode(node, obfuscateText)
        : undefined;
      if (customPrint !== undefined && customPrint.length > 0) {
        return customPrint;
      }
      if (require("Lexical").$isTextNode(node)) {
        var text = node.getTextContent();
        var title =
          text.length === 0
            ? "(empty)"
            : '"' + normalize(text, obfuscateText) + '"';
        var properties = printAllTextNodeProperties(node);
        return [
          title,
          properties.length !== 0 ? "{ " + properties + " }" : null,
        ]
          .filter(Boolean)
          .join(" ")
          .trim();
      } else if (require("LexicalLink").$isLinkNode(node)) {
        var link = node.getURL();
        var _title =
          link.length === 0
            ? "(empty)"
            : '"' + normalize(link, obfuscateText) + '"';
        var _properties = printAllLinkNodeProperties(node);
        return [
          _title,
          _properties.length !== 0 ? "{ " + _properties + " }" : null,
        ]
          .filter(Boolean)
          .join(" ")
          .trim();
      } else if (require("LexicalMark").$isMarkNode(node)) {
        return "ids: [ " + node.getIDs().join(", ") + " ]";
      } else if (require("Lexical").$isParagraphNode(node)) {
        var formatText = printTextFormatProperties(node);
        var paragraphData = formatText !== "" ? "{ " + formatText + " }" : "";
        paragraphData += node.__style ? "(" + node.__style + ")" : "";
        return paragraphData;
      } else {
        return "";
      }
    }
    function printTextFormatProperties(nodeOrSelection) {
      var str = FORMAT_PREDICATES_PARAGRAPH.map(function (predicate) {
        return predicate(nodeOrSelection);
      })
        .filter(Boolean)
        .join(", ")
        .toLocaleLowerCase();
      if (str !== "") {
        str = "format: " + str;
      }
      return str;
    }
    function printAllTextNodeProperties(node) {
      return [
        printFormatProperties(node),
        printDetailProperties(node),
        printModeProperties(node),
        printStateProperties(node),
      ]
        .filter(Boolean)
        .join(", ");
    }
    function printAllLinkNodeProperties(node) {
      return [
        printTargetProperties(node),
        printRelProperties(node),
        printTitleProperties(node),
        printStateProperties(node),
      ]
        .filter(Boolean)
        .join(", ");
    }
    function printDetailProperties(nodeOrSelection) {
      var str = DETAIL_PREDICATES.map(function (predicate) {
        return predicate(nodeOrSelection);
      })
        .filter(Boolean)
        .join(", ")
        .toLocaleLowerCase();
      if (str !== "") {
        str = "detail: " + str;
      }
      return str;
    }
    function printModeProperties(nodeOrSelection) {
      var str = MODE_PREDICATES.map(function (predicate) {
        return predicate(nodeOrSelection);
      })
        .filter(Boolean)
        .join(", ")
        .toLocaleLowerCase();
      if (str !== "") {
        str = "mode: " + str;
      }
      return str;
    }
    function printFormatProperties(nodeOrSelection) {
      var str = FORMAT_PREDICATES.map(function (predicate) {
        return predicate(nodeOrSelection);
      })
        .filter(Boolean)
        .join(", ")
        .toLocaleLowerCase();
      if (str !== "") {
        str = "format: " + str;
      }
      return str;
    }
    function printTargetProperties(node) {
      var str = node.getTarget();

      if (str != null) {
        str = "target: " + str;
      }
      return str;
    }
    function printRelProperties(node) {
      var str = node.getRel();

      if (str != null) {
        str = "rel: " + str;
      }
      return str;
    }
    function printTitleProperties(node) {
      var str = node.getTitle();

      if (str != null) {
        str = "title: " + str;
      }
      return str;
    }
    function printStateProperties(node) {
      if (!node.__state) {
        return false;
      }
      var states = [];
      for (var _ref7 of node.__state.knownState.entries()) {
        var stateType = _ref7[0];
        var value = _ref7[1];
        if (stateType.isEqual(value, stateType.defaultValue)) {
          continue;
        }
        var textValue = JSON.stringify(stateType.unparse(value));
        states.push("[" + stateType.key + ": " + textValue + "]");
      }
      var str = states.join(",");
      if (str !== "") {
        str = "state: " + str;
      }
      return str;
    }
    function $printSelectedCharsLine(_ref8) {
      var indent = _ref8.indent,
        isSelected = _ref8.isSelected,
        node = _ref8.node,
        nodeKeyDisplay = _ref8.nodeKeyDisplay,
        selection = _ref8.selection,
        typeDisplay = _ref8.typeDisplay;

      if (
        !require("Lexical").$isTextNode(node) ||
        !require("Lexical").$isRangeSelection(selection) ||
        !isSelected ||
        require("Lexical").$isElementNode(node)
      ) {
        return "";
      }

      var anchor = selection.anchor;
      var focus = selection.focus;
      if (
        node.getTextContent() === "" ||
        (anchor.getNode() === selection.focus.getNode() &&
          anchor.offset === focus.offset)
      ) {
        return "";
      }
      var _$getSelectionStartEn = $getSelectionStartEnd(node, selection),
        start = _$getSelectionStartEn[0],
        end = _$getSelectionStartEn[1];
      if (start === end) {
        return "";
      }
      var selectionLastIndent =
        indent[indent.length - 1] === SYMBOLS.hasNextSibling
          ? SYMBOLS.ancestorHasNextSibling
          : SYMBOLS.ancestorIsLastChild;
      var indentionChars = [].concat(
        Array.from(indent.slice(0, indent.length - 1)),
        [selectionLastIndent],
      );
      var unselectedChars = Array(start + 1).fill(" ");
      var selectedChars = Array(end - start).fill(SYMBOLS.selectedChar);
      var paddingLength = typeDisplay.length + 2;

      var nodePrintSpaces = Array(nodeKeyDisplay.length + paddingLength).fill(
        " ",
      );
      return (
        [
          SYMBOLS.selectedLine,
          indentionChars.join(" "),
          []
            .concat(
              Array.from(nodePrintSpaces),
              Array.from(unselectedChars),
              Array.from(selectedChars),
            )
            .join(""),
        ].join(" ") + "\n"
      );
    }
    function printPrettyHTML(str) {
      var div = document.createElement("div");
      div.innerHTML = str.trim();
      return prettifyHTML(div, 0).innerHTML;
    }
    function prettifyHTML(node, level) {
      var indentBefore = new Array(level++ + 1).join("  ");
      var indentAfter = new Array(level - 1).join("  ");
      var textNode;
      for (var i = 0; i < node.children.length; i++) {
        textNode = document.createTextNode("\n" + indentBefore);
        node.insertBefore(textNode, node.children[i]);
        prettifyHTML(node.children[i], level);
        if (node.lastElementChild === node.children[i]) {
          textNode = document.createTextNode("\n" + indentAfter);
          node.appendChild(textNode);
        }
      }
      return node;
    }
    function $getSelectionStartEnd(node, selection) {
      var anchorAndFocus = selection.getStartEndPoints();
      if (
        require("Lexical").$isNodeSelection(selection) ||
        anchorAndFocus === null
      ) {
        return [-1, -1];
      }
      var anchor = anchorAndFocus[0],
        focus = anchorAndFocus[1];
      var textContent = node.getTextContent();
      var textLength = textContent.length;
      var start = -1;
      var end = -1;

      if (anchor.type === "text" && focus.type === "text") {
        var anchorNode = anchor.getNode();
        var focusNode = focus.getNode();
        if (
          anchorNode === focusNode &&
          node === anchorNode &&
          anchor.offset !== focus.offset
        ) {
          var _ref9 =
            anchor.offset < focus.offset
              ? [anchor.offset, focus.offset]
              : [focus.offset, anchor.offset];
          start = _ref9[0];
          end = _ref9[1];
        } else if (node === anchorNode) {
          var _ref0 = anchorNode.isBefore(focusNode)
            ? [anchor.offset, textLength]
            : [0, anchor.offset];
          start = _ref0[0];
          end = _ref0[1];
        } else if (node === focusNode) {
          var _ref1 = focusNode.isBefore(anchorNode)
            ? [focus.offset, textLength]
            : [0, focus.offset];
          start = _ref1[0];
          end = _ref1[1];
        } else {
          start = 0;
          end = textLength;
        }
      }

      var numNonSingleWidthCharBeforeSelection = (
        textContent.slice(0, start).match(NON_SINGLE_WIDTH_CHARS_REGEX) || []
      ).length;
      var numNonSingleWidthCharInSelection = (
        textContent.slice(start, end).match(NON_SINGLE_WIDTH_CHARS_REGEX) || []
      ).length;
      return [
        start + numNonSingleWidthCharBeforeSelection,
        end +
          numNonSingleWidthCharBeforeSelection +
          numNonSingleWidthCharInSelection,
      ];
    }

    var LARGE_EDITOR_STATE_SIZE = 1000;

    var TreeView = react.forwardRef(
      function TreeViewWrapped(
        _ref10,

        ref,
      ) {
        var treeTypeButtonClassName = _ref10.treeTypeButtonClassName,
          timeTravelButtonClassName = _ref10.timeTravelButtonClassName,
          timeTravelPanelSliderClassName =
            _ref10.timeTravelPanelSliderClassName,
          timeTravelPanelButtonClassName =
            _ref10.timeTravelPanelButtonClassName,
          viewClassName = _ref10.viewClassName,
          timeTravelPanelClassName = _ref10.timeTravelPanelClassName,
          editorState = _ref10.editorState,
          setEditorState = _ref10.setEditorState,
          setEditorReadOnly = _ref10.setEditorReadOnly,
          generateContent = _ref10.generateContent,
          _ref10$commandsLog = _ref10.commandsLog,
          commandsLog = _ref10$commandsLog === void 0 ? [] : _ref10$commandsLog;
        var _react$useState = react.useState([]),
          timeStampedEditorStates = _react$useState[0],
          setTimeStampedEditorStates = _react$useState[1];
        var _react$useState2 = react.useState(""),
          content = _react$useState2[0],
          setContent = _react$useState2[1];
        var _react$useState3 = react.useState(false),
          timeTravelEnabled = _react$useState3[0],
          setTimeTravelEnabled = _react$useState3[1];
        var _react$useState4 = react.useState(false),
          showExportDOM = _react$useState4[0],
          setShowExportDOM = _react$useState4[1];
        var playingIndexRef = react.useRef(0);
        var inputRef = react.useRef(null);
        var _react$useState5 = react.useState(false),
          isPlaying = _react$useState5[0],
          setIsPlaying = _react$useState5[1];
        var _react$useState6 = react.useState(false),
          isLimited = _react$useState6[0],
          setIsLimited = _react$useState6[1];
        var _react$useState7 = react.useState(false),
          showLimited = _react$useState7[0],
          setShowLimited = _react$useState7[1];
        var lastEditorStateRef = react.useRef(null);
        var lastCommandsLogRef = react.useRef([]);
        var lastGenerationID = react.useRef(0);
        var generateTree = react.useCallback(
          function (exportDOM) {
            var myID = ++lastGenerationID.current;
            generateContent(exportDOM)
              .then(function (treeText) {
                if (myID === lastGenerationID.current) {
                  setContent(treeText);
                }
              })
              ["catch"](function (err) {
                if (myID === lastGenerationID.current) {
                  setContent(
                    "Error rendering tree: " +
                      err.message +
                      "\n\nStack:\n" +
                      err.stack,
                  );
                }
              });
          },
          [generateContent],
        );
        react.useEffect(
          function () {
            if (
              !showLimited &&
              editorState._nodeMap.size > LARGE_EDITOR_STATE_SIZE
            ) {
              setIsLimited(true);
              if (!showLimited) {
                return;
              }
            }

            var shouldUpdate =
              lastEditorStateRef.current !== editorState ||
              lastCommandsLogRef.current !== commandsLog;
            if (shouldUpdate) {
              var isEditorStateChange =
                lastEditorStateRef.current !== editorState;
              lastEditorStateRef.current = editorState;
              lastCommandsLogRef.current = commandsLog;
              generateTree(showExportDOM);

              if (!timeTravelEnabled && isEditorStateChange) {
                setTimeStampedEditorStates(function (currentEditorStates) {
                  return [].concat(Array.from(currentEditorStates), [
                    [Date.now(), editorState],
                  ]);
                });
              }
            }
          },
          [
            editorState,
            generateTree,
            showExportDOM,
            showLimited,
            timeTravelEnabled,
            commandsLog,
          ],
        );
        var totalEditorStates = timeStampedEditorStates.length;
        react.useEffect(
          function () {
            if (isPlaying) {
              var timeoutId;
              var _play = function play() {
                var currentIndex = playingIndexRef.current;
                if (currentIndex === totalEditorStates - 1) {
                  setIsPlaying(false);
                  return;
                }
                var currentTime = timeStampedEditorStates[currentIndex][0];
                var nextTime = timeStampedEditorStates[currentIndex + 1][0];
                var timeDiff = nextTime - currentTime;
                timeoutId = setTimeout(function () {
                  playingIndexRef.current++;
                  var index = playingIndexRef.current;
                  var input = inputRef.current;
                  if (input !== null) {
                    input.value = String(index);
                  }
                  setEditorState(timeStampedEditorStates[index][1]);
                  _play();
                }, timeDiff);
              };
              _play();
              return function () {
                clearTimeout(timeoutId);
              };
            }
          },
          [
            timeStampedEditorStates,
            isPlaying,
            totalEditorStates,
            setEditorState,
          ],
        );
        var handleExportModeToggleClick =
          function handleExportModeToggleClick() {
            generateTree(!showExportDOM);
            setShowExportDOM(!showExportDOM);
          };
        return jsxRuntime.jsxs("div", {
          className: viewClassName,
          children: [
            !showLimited && isLimited
              ? jsxRuntime.jsxs("div", {
                  style: {
                    padding: 20,
                  },
                  children: [
                    jsxRuntime.jsx("span", {
                      style: {
                        marginRight: 20,
                      },
                      children:
                        "Detected large EditorState, this can impact debugging performance.",
                    }),
                    jsxRuntime.jsx("button", {
                      onClick: function onClick() {
                        setShowLimited(true);
                      },
                      style: {
                        background: "transparent",
                        border: "1px solid white",
                        color: "white",
                        cursor: "pointer",
                        padding: 5,
                      },
                      children: "Show full tree",
                    }),
                  ],
                })
              : null,
            !showLimited
              ? jsxRuntime.jsx("button", {
                  onClick: function onClick() {
                    return handleExportModeToggleClick();
                  },
                  className: treeTypeButtonClassName,
                  type: "button",
                  children: showExportDOM ? "Tree" : "Export DOM",
                })
              : null,
            !timeTravelEnabled &&
              (showLimited || !isLimited) &&
              totalEditorStates > 2 &&
              jsxRuntime.jsx("button", {
                onClick: function onClick() {
                  setEditorReadOnly(true);
                  playingIndexRef.current = totalEditorStates - 1;
                  setTimeTravelEnabled(true);
                },
                className: timeTravelButtonClassName,
                type: "button",
                children: "Time Travel",
              }),
            (showLimited || !isLimited) &&
              jsxRuntime.jsx("pre", {
                ref: ref,
                children: content,
              }),
            timeTravelEnabled &&
              (showLimited || !isLimited) &&
              jsxRuntime.jsxs("div", {
                className: timeTravelPanelClassName,
                children: [
                  jsxRuntime.jsx("button", {
                    className: timeTravelPanelButtonClassName,
                    onClick: function onClick() {
                      if (playingIndexRef.current === totalEditorStates - 1) {
                        playingIndexRef.current = 1;
                      }
                      setIsPlaying(!isPlaying);
                    },
                    type: "button",
                    children: isPlaying ? "Pause" : "Play",
                  }),
                  jsxRuntime.jsx("input", {
                    className: timeTravelPanelSliderClassName,
                    ref: inputRef,
                    onChange: function onChange(event) {
                      var editorStateIndex = Number(event.target.value);
                      var timeStampedEditorState =
                        timeStampedEditorStates[editorStateIndex];
                      if (timeStampedEditorState) {
                        playingIndexRef.current = editorStateIndex;
                        setEditorState(timeStampedEditorState[1]);
                      }
                    },
                    type: "range",
                    min: "1",
                    max: totalEditorStates - 1,
                  }),
                  jsxRuntime.jsx("button", {
                    className: timeTravelPanelButtonClassName,
                    onClick: function onClick() {
                      setEditorReadOnly(false);
                      var index = timeStampedEditorStates.length - 1;
                      var timeStampedEditorState =
                        timeStampedEditorStates[index];
                      setEditorState(timeStampedEditorState[1]);
                      var input = inputRef.current;
                      if (input !== null) {
                        input.value = String(index);
                      }
                      setTimeTravelEnabled(false);
                      setIsPlaying(false);
                    },
                    type: "button",
                    children: "Exit",
                  }),
                ],
              }),
          ],
        });
      },
    );

    function registerLexicalCommandLogger(editor, setLoggedCommands) {
      var unregisterCommandListeners = [];
      var index = 0;
      var _loop = function _loop(command) {
        unregisterCommandListeners.push(
          editor.registerCommand(
            command,
            function (payload) {
              index += 1;
              var entry = {
                index: index,
                payload: payload,
                type: command.type ? command.type : "UNKNOWN",
              };
              setLoggedCommands(function (state) {
                return [].concat(Array.from(state.slice(-9)), [entry]);
              });
              return false;
            },
            require("Lexical").COMMAND_PRIORITY_CRITICAL,
          ),
        );
      };
      for (var command of editor._commands.keys()) {
        _loop(command);
      }
      return function () {
        return unregisterCommandListeners.forEach(function (unregister) {
          return unregister();
        });
      };
    }
    function useLexicalCommandsLog(editor) {
      var _react$useState8 = react.useState([]),
        loggedCommands = _react$useState8[0],
        setLoggedCommands = _react$useState8[1];
      react.useEffect(
        function () {
          return registerLexicalCommandLogger(editor, setLoggedCommands);
        },
        [editor],
      );
      return loggedCommands;
    }

    exports.TreeView = TreeView;
    exports.generateContent = generateContent;
    exports.registerLexicalCommandLogger = registerLexicalCommandLogger;
    exports.useLexicalCommandsLog = useLexicalCommandsLog;
  },
  null,
);
