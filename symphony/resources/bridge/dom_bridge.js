(function (root) {
  "use strict";

  function queryAll(selectors) {
    var found = [];
    var list = selectors || [];
    for (var i = 0; i < list.length; i += 1) {
      var nodes;
      try {
        nodes = document.querySelectorAll(list[i]);
      } catch (error) {
        continue;
      }
      for (var n = 0; n < nodes.length; n += 1) found.push(nodes[n]);
    }
    return found;
  }

  function isVisible(el) {
    if (!el || el.nodeType !== 1) return false;
    var style = window.getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden") return false;
    if (Number(style.opacity) === 0) return false;
    var rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  function queryFirst(selectors) {
    var all = queryAll(selectors);
    for (var i = 0; i < all.length; i += 1) {
      if (isVisible(all[i])) return all[i];
    }
    return all.length ? all[0] : null;
  }

  function queryLast(selectors) {
    var all = queryAll(selectors);
    var visible = [];
    for (var i = 0; i < all.length; i += 1) {
      if (isVisible(all[i])) visible.push(all[i]);
    }
    if (visible.length) return visible[visible.length - 1];
    return all.length ? all[all.length - 1] : null;
  }

  function resolveComposer(node) {
    if (!node) return null;
    if (node instanceof HTMLTextAreaElement || node instanceof HTMLInputElement) return node;
    if (node.isContentEditable) return node;
    if (node.querySelector) {
      var inner = node.querySelector("textarea, input, [contenteditable='true'], [contenteditable='']");
      if (inner) return inner;
    }
    return node;
  }

  function composerKind(el, hinted) {
    if (!el) return "missing";
    if (hinted === "textarea") return "text";
    if (hinted === "contenteditable") return "editable";
    if (el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement) return "text";
    if (el.isContentEditable) return "editable";
    return "text";
  }

  function setNativeValue(el, value, emitInput) {
    var previous = el.value || "";
    var proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    var prototypeSetter = Object.getOwnPropertyDescriptor(proto, "value");
    var ownSetter = Object.getOwnPropertyDescriptor(el, "value");
    var setter =
      prototypeSetter && typeof prototypeSetter.set === "function"
        ? prototypeSetter.set
        : ownSetter && typeof ownSetter.set === "function"
          ? ownSetter.set
          : null;
    var tracker = el._valueTracker;
    if (tracker && typeof tracker.setValue === "function") tracker.setValue(previous);
    if (setter) setter.call(el, value);
    else el.value = value;
    if (emitInput === false) return;
    el.dispatchEvent(
      new InputEvent("input", {
        bubbles: true,
        cancelable: true,
        inputType: "insertText",
        data: value,
      }),
    );
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function textOf(el) {
    if (!el) return "";
    if (el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement) return el.value || "";
    return el.innerText || el.textContent || "";
  }

  function selectContents(el, collapseEnd) {
    var selection = window.getSelection();
    if (!selection) return;
    var range = document.createRange();
    range.selectNodeContents(el);
    if (collapseEnd) range.collapse(false);
    selection.removeAllRanges();
    selection.addRange(range);
  }

  function clipboardPaste(el, text) {
    try {
      var transfer = new DataTransfer();
      transfer.setData("text/plain", text);
      return el.dispatchEvent(
        new ClipboardEvent("paste", {
          bubbles: true,
          cancelable: true,
          clipboardData: transfer,
        }),
      );
    } catch (error) {
      return true;
    }
  }

  function pasteIntoEditable(el, text, policy) {
    var clearFirst = !policy || policy.clearBeforePaste !== false;
    var emitInput = !policy || policy.inputEvent !== false;
    var probe = text.slice(0, Math.min(24, text.length));
    function landed() {
      return probe.length === 0 || textOf(el).indexOf(probe) !== -1;
    }

    el.focus();
    if (clearFirst) {
      selectContents(el, false);
      try {
        document.execCommand("delete", false);
      } catch (error) {
        el.textContent = "";
      }
    } else {
      selectContents(el, true);
    }

    var beforeHandled = false;
    try {
      beforeHandled =
        el.dispatchEvent(
          new InputEvent("beforeinput", {
            bubbles: true,
            cancelable: true,
            inputType: "insertFromPaste",
            data: text,
          }),
        ) === false;
    } catch (error) {
      beforeHandled = false;
    }

    if (!landed()) {
      var pasteHandled = clipboardPaste(el, text) === false;
      if (!landed() && !pasteHandled) {
        try {
          if (clearFirst) selectContents(el, false);
          document.execCommand("insertText", false, text);
        } catch (error) {
          /* execCommand is the fallback, not the only path */
        }
      }
    }

    if (!landed()) {
      el.textContent = clearFirst ? text : (el.textContent || "") + text;
    }

    if (emitInput && !beforeHandled) {
      el.dispatchEvent(
        new InputEvent("input", {
          bubbles: true,
          cancelable: true,
          inputType: "insertFromPaste",
          data: text,
        }),
      );
    }
    return landed();
  }

  function writeComposer(el, text, policy, hinted) {
    var kind = composerKind(el, hinted);
    var rules = policy || {};
    if (kind === "text") {
      var probe = text.slice(0, Math.min(24, text.length));
      el.focus();
      var hostHandled = clipboardPaste(el, text) === false;
      var hasProbe = probe.length === 0 || (el.value || "").indexOf(probe) !== -1;
      if (!hasProbe || !hostHandled) {
        var next = rules.clearBeforePaste === false ? (el.value || "") + text : text;
        if ((el.value || "") !== next || !hasProbe) setNativeValue(el, next, rules.inputEvent !== false);
      }
      return { kind: kind, landed: probe.length === 0 || (el.value || "").indexOf(probe) !== -1 };
    }
    return { kind: "editable", landed: pasteIntoEditable(el, text, rules) };
  }

  function pressEnter(el, modifier) {
    var init = {
      key: "Enter",
      code: "Enter",
      keyCode: 13,
      which: 13,
      bubbles: true,
      cancelable: true,
      ctrlKey: modifier === "ctrl",
      metaKey: modifier === "meta",
      shiftKey: false,
    };
    el.dispatchEvent(new KeyboardEvent("keydown", init));
    el.dispatchEvent(new KeyboardEvent("keypress", init));
    el.dispatchEvent(new KeyboardEvent("keyup", init));
  }

  function buttonUsable(button) {
    if (!button || !isVisible(button)) return false;
    if (button.disabled) return false;
    if (button.getAttribute("aria-disabled") === "true") return false;
    return true;
  }

  function submitComposer(config, composer) {
    var buttons = queryAll(config.submit && config.submit.selectors);
    for (var i = 0; i < buttons.length; i += 1) {
      if (buttonUsable(buttons[i])) {
        buttons[i].click();
        return "click";
      }
    }
    var fallback = config.submit && config.submit.fallback;
    if (fallback === "enter") {
      pressEnter(composer, (config.submit && config.submit.modifier) || "none");
      return "enter";
    }
    return "none";
  }

  function languageFromNode(node) {
    if (!node) return "";
    var className = typeof node.className === "string" ? node.className : "";
    var match = className.match(/language-([A-Za-z0-9+#-]+)/);
    if (match) return match[1];
    if (node.querySelector) {
      var inner = node.querySelector("[class*='language-']");
      if (inner && inner !== node) return languageFromNode(inner);
    }
    return "";
  }

  function extractFences(text, policy) {
    var open = (policy && policy.open) || "```";
    var parts = String(text || "").split(open);
    var fences = [];
    var markerCount = parts.length - 1;
    var limit = parts.length;
    if (markerCount % 2 !== 0) limit -= 1;
    for (var i = 1; i < limit; i += 2) {
      var body = parts[i];
      var nl = body.indexOf("\n");
      if (nl < 0) continue;
      var language = body.slice(0, nl).trim() || "text";
      var code = body.slice(nl + 1).replace(/\n$/, "");
      fences.push({ language: language, code: code });
    }
    if (!fences.length) return null;
    var prefer = (policy && policy.preferLanguage) || [];
    for (var p = 0; p < prefer.length; p += 1) {
      for (var f = fences.length - 1; f >= 0; f -= 1) {
        if (String(fences[f].language).toLowerCase() === String(prefer[p]).toLowerCase()) return fences[f];
      }
    }
    return fences[fences.length - 1];
  }

  function extractCode(messageNode, text, config) {
    var block = queryLast(config.codeBlocks && config.codeBlocks.selectors);
    if (block) {
      var domCode = block.textContent || "";
      if (domCode.trim()) {
        return { code: domCode.replace(/\n$/, ""), language: languageFromNode(block) || "text", source: "dom" };
      }
    }
    var fence = extractFences(text, config.codeFence || {});
    if (fence) return { code: fence.code, language: fence.language, source: "fence" };
    return { code: "", language: "", source: "none", messageNode: messageNode ? true : false };
  }

  function streamingNow(config) {
    var selectors = []
      .concat((config.streaming && config.streaming.selectors) || [])
      .concat((config.stop && config.stop.selectors) || []);
    var nodes = queryAll(selectors);
    for (var i = 0; i < nodes.length; i += 1) {
      if (isVisible(nodes[i])) return true;
    }
    return false;
  }

  function create(config) {
    var handle = null;

    function cancel() {
      if (!handle) return;
      handle.cancelled = true;
      if (handle.observer) handle.observer.disconnect();
      if (handle.timer) clearInterval(handle.timer);
      if (handle.timeout) clearTimeout(handle.timeout);
      if (handle.kick) clearTimeout(handle.kick);
      if (handle.settle) clearTimeout(handle.settle);
      handle = null;
    }

    function arm(prompt, emit) {
      cancel();
      var notify = typeof emit === "function" ? emit : function () {};
      var session = { cancelled: false, observer: null, timer: null, timeout: null };
      handle = session;
      var settle = (config.paste && config.paste.settleMs) || 0;
      var stableMs = (config.streaming && config.streaming.stableMs) || 700;

      var ready = resolveComposer(queryFirst(config.ready && config.ready.selectors) || queryFirst(config.input && config.input.selectors));
      var composer = resolveComposer(queryFirst(config.input && config.input.selectors));
      if (!composer) {
        notify({ type: "failed", reason: "composer-missing" });
        return;
      }
      notify({ type: "armed", providerId: config.id || "", ready: !!ready });

      var wrote = writeComposer(composer, String(prompt == null ? "" : prompt), config.paste || {}, config.input && config.input.kind);
      notify({ type: "pasted", kind: wrote.kind, landed: wrote.landed });

      session.kick = setTimeout(function () {
        if (session.cancelled) return;
        session.settle = setTimeout(function () {
          if (session.cancelled) return;
          var how = submitComposer(config, composer);
          notify({ type: "submitted", how: how });
          watch(session, notify, stableMs);
        }, settle);
      }, 0);
    }

    function watch(session, notify, stableMs) {
      var lastChange = Date.now();
      var sawAssistant = false;
      var lastStreamChars = -1;
      var rootNode = document.body || document.documentElement;
      var observer = new MutationObserver(function (records) {
        lastChange = Date.now();
        notify({ type: "mutation", count: records.length });
      });
      session.observer = observer;
      var flags = config.observer || {};
      observer.observe(rootNode, {
        subtree: flags.subtree !== false,
        childList: flags.childList !== false,
        characterData: flags.characterData !== false,
        attributes: flags.attributes === true,
      });

      session.timer = setInterval(function () {
        if (session.cancelled) return;
        var node = queryLast(config.assistantMessages && config.assistantMessages.selectors);
        var text = textOf(node);
        if (text.trim()) sawAssistant = true;
        var streaming = streamingNow(config);
        if (streaming && text.length !== lastStreamChars) {
          lastStreamChars = text.length;
          notify({ type: "streaming", chars: text.length });
        }
        var quietFor = Date.now() - lastChange;
        if (sawAssistant && !streaming && quietFor >= stableMs) {
          var code = extractCode(node, text, config);
          cancel();
          notify({
            type: "complete",
            text: text,
            code: code.code,
            language: code.language,
            codeSource: code.source,
          });
        }
      }, 100);

      session.timeout = setTimeout(function () {
        if (session.cancelled) return;
        var node = queryLast(config.assistantMessages && config.assistantMessages.selectors);
        var text = textOf(node);
        var code = extractCode(node, text, config);
        cancel();
        notify({
          type: "failed",
          reason: "timeout",
          text: text,
          code: code.code,
          language: code.language,
        });
      }, 120000);
    }

    return { arm: arm, cancel: cancel };
  }

  root.SymphonyDomBridge = { create: create };
})(typeof globalThis !== "undefined" ? globalThis : this);
