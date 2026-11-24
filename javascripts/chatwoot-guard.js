/*
 * Chatwoot's widget SDK (sentinel.troysk.com/packs/js/sdk.js) installs an
 * unguarded window resize listener that posts to its widget iframe:
 *
 *   window.addEventListener("resize", ...postMessage...)
 *
 * If the iframe is detached while a resize fires (page tooling, an extension
 * removing it, or a transient teardown), the SDK throws
 * "Cannot read properties of null (reading 'postMessage')". The failure is
 * transient but reaches Sentry/GlitchTip as an unhandled error.
 *
 * Run the SDK's synchronous setup with only that resize listener guarded, so
 * the known detached-iframe failure is contained while every other error
 * still surfaces.
 */
(function (w) {
  "use strict";

  function isDetachedChatwootIframeError(error) {
    return (
      error instanceof TypeError &&
      /Cannot read properties of null \(reading '(?:contentWindow|postMessage)'\)/.test(
        error.message
      )
    );
  }

  function runWithGuardedResizeListener(callback, windowObj) {
    var target = windowObj || w;
    var addEventListener = target && target.addEventListener;

    if (typeof addEventListener !== "function" || typeof callback !== "function") {
      return callback();
    }

    var ownDescriptor = Object.getOwnPropertyDescriptor(target, "addEventListener");

    target.addEventListener = function (type, listener, options) {
      if (type !== "resize" || typeof listener !== "function") {
        return addEventListener.call(this, type, listener, options);
      }

      return addEventListener.call(
        this,
        type,
        function (event) {
          try {
            return listener.call(this, event);
          } catch (error) {
            if (isDetachedChatwootIframeError(error)) return;
            throw error;
          }
        },
        options
      );
    };

    try {
      return callback();
    } finally {
      if (ownDescriptor) {
        Object.defineProperty(target, "addEventListener", ownDescriptor);
      } else {
        delete target.addEventListener;
      }
    }
  }

  w.runWithGuardedResizeListener = runWithGuardedResizeListener;
  w.isDetachedChatwootIframeError = isDetachedChatwootIframeError;
})(window);
