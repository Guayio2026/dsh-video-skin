window.__ModuleLoader__.load({
  id: "dsh-video-skin",
  factory() {
    const layerClass = "dsh-poker-wallpaper";
    // Small vector ornaments stay crisp at different Windows display scales.
    const decoration = markup => 'url("data:image/svg+xml,' + encodeURIComponent(markup) + '")';
    const star = decoration('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M8 0.8 9.7 6.3 15.2 8 9.7 9.7 8 15.2 6.3 9.7.8 8l5.5-1.7Z" fill="#f7d99c" stroke="#71506b" stroke-width=".8"/></svg>');
    const pendant = decoration(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 64">
      <path d="M9 5q0 10 7 17m-3-17q0 9 4 14" fill="none" stroke="#e4c18c" stroke-width="1.5"/>
      <g transform="translate(6 22) rotate(-14 12 1)">
        <rect x="4" y="2" width="23" height="32" rx="3" fill="#4b223a" stroke="#e8c68d"/>
        <rect width="23" height="32" rx="3" fill="#24182f" stroke="#ffdda1" stroke-width="1.5"/>
        <rect x="2.6" y="2.6" width="17.8" height="26.8" rx="1.6" fill="none" stroke="#a6777f" stroke-width=".65"/>
        <path d="M11.5 21.8C9.8 20.3 4.7 16.6 5.4 13.4c.8-3.6 4.8-3.6 6.1-.8 2.1-3.3 5.9-2.4 6.2.7.3 3.1-4.4 7.3-6.2 8.5Z" fill="#eb526a" stroke="#f2ae9a" stroke-width=".6"/>
        <path d="m5 5 1 1.6L5 8.2 4 6.6zm13 19 1 1.6-1 1.6-1-1.6z" fill="#f4d19a"/>
        <circle cx="12" cy="1" r="2" fill="#38213d" stroke="#f5d399"/>
      </g></svg>`);
    const css = `
      html[data-poker-glass] body { isolation: isolate; }
      @media not (forced-colors: active) {
        html[data-poker-glass] body {
          background: #17152f var(--poker-poster) center / cover fixed no-repeat !important;
        }
        [data-poker-stage] { position: relative; isolation: isolate; }
      }
      .dsh-poker-wallpaper {
        container-type: size;
        position: absolute;
        inset: 0;
        z-index: -1;
        overflow: hidden;
        pointer-events: none;
        background: #10142b;
      }
      .dsh-poker-wallpaper > video {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
      }
      /* In the source artwork the face is near x=23%, y=36%.
         Bias a narrow crop towards the face; keep the crown on ultrawide displays. */
      @container (max-aspect-ratio: 5/4) {
        .dsh-poker-wallpaper > video { object-position: 23% center; }
      }
      @container (min-aspect-ratio: 21/9) {
        .dsh-poker-wallpaper > video { object-position: center 25%; }
      }
      /* Limit the stretch of the 16:9 master, then let the stage trim the
         excess. Keep the left poker emblems and the upper glove in view. */
      [data-poker-fit="whole"] > video {
        width: max(100%, 164cqh);
        height: max(100%, 54cqw);
        object-fit: fill;
      }
      @container (max-aspect-ratio: 5/4) {
        [data-poker-fit="whole"] > video {
          position: relative;
          left: 23%;
          transform: translateX(-23%);
        }
      }
/* Stable chat attributes plus the shell classes shipped in DSH 0.2.0-rc.2. */
@media not (forced-colors: active) {
  html[data-poker-glass] {
    --poker-rail: rgb(22 20 45 / 77%);
    --poker-bar: rgb(21 18 39 / 68%);
    --poker-card: rgb(24 21 44 / 84%);
    --poker-chip: rgb(30 25 51 / 76%);
    --poker-rule: rgb(255 216 167 / 31%);
    --poker-text: #faf5ff;
    --poker-muted: #e0d9eb;
  }
  html[data-poker-glass]:has(body[data-ds-dark-theme]) {
    --poker-rail: rgb(15 14 32 / 82%);
    --poker-bar: rgb(14 13 29 / 75%);
    --poker-card: rgb(19 17 36 / 88%);
  }

  /* The chat flex item already gets its width from the native layout. */
  html[data-poker-glass] .BynINW_centerCol [data-phase] > [data-conversation-region="chat"] {
    container-type: inline-size;
  }
  html[data-poker-glass] .BynINW_centerCol [data-phase] > [data-conversation-region="chat"]::after {
    --frame-gap: clamp(2px, .32cqw, 5px);
    --corner-size: clamp(8px, 1cqw, 14px);
    content: "";
    position: absolute;
    inset: 0;
    box-sizing: border-box;
    border: 1px solid rgb(245 207 140 / .82);
    z-index: 2;
    pointer-events: none;
    /* A negative outline offset draws a single inner line without a tinted band. */
    outline: 1px solid rgb(170 133 195 / .65);
    outline-offset: calc(-1px - var(--frame-gap));
    background-image: ${pendant}, ${star}, ${star}, ${star};
    background-position: left top, right top, left bottom, right bottom;
    background-size: clamp(23px, 3cqw, 45px) auto,
      var(--corner-size) var(--corner-size), var(--corner-size) var(--corner-size),
      var(--corner-size) var(--corner-size);
    background-repeat: no-repeat;
  }
  /* Clear the overlapping white center-column and conversation canvases. */
  html[data-poker-glass] :is(.BynINW_frame, .BynINW_centerCol, .Dc7zOa_root,
      ._2H3hWW_root, .Dc7zOa_composerSeat) {
    background: transparent !important;
  }
  html[data-poker-glass] .BynINW_frame::before { background: var(--poker-rail) !important; }
  /* Draw both rules inside the rails so the native resize handles keep
     their original hit areas and the chat viewport keeps its full width. */
  html[data-poker-glass] :is(.BynINW_sidebarCol, .BynINW_rightbarCol) {
    background: linear-gradient(180deg, rgb(64 47 77 / 14%), transparent 35%),
                var(--poker-rail) !important;
    backdrop-filter: blur(9px);
  }
  html[data-poker-glass] .BynINW_sidebarCol {
    box-shadow: inset -1px 0 var(--poker-rule);
  }
  html[data-poker-glass] .BynINW_rightbarCol {
    box-shadow: inset 1px 0 var(--poker-rule);
  }
  /* DockKit paints a second backing inside its column. Clear only that
     backing; document previews, web pages and terminals own their contents. */
  html[data-poker-glass] .OUqwTW_panel :is(._tabHost_6nhg2_162:not(._float_6nhg2_156), ._emptyTabHost_6nhg2_143) {
    background: transparent;
    border-inline-start-color: var(--poker-rule);
  }
  html[data-poker-glass] .OUqwTW_panel :is([data-dockkit-strip], .unKlVG_guide) {
    --dsw-alias-label-primary: var(--poker-text);
    --dsw-alias-label-secondary: var(--poker-muted);
    --dsw-alias-label-tertiary: #d5cddd;
    --dsw-alias-bg-layer-1: rgb(36 29 56 / 78%);
    --dsw-alias-border-l3: var(--poker-rule);
    --dsw-alias-interactive-bg-hover: rgb(92 71 111 / 82%);
    --dsw-alias-markdown-tag: rgb(86 67 105 / 78%);
    color: var(--poker-text);
  }
  html[data-poker-glass] .OUqwTW_panel [data-dockkit-strip] {
    background: var(--poker-bar);
    box-shadow: inset 0 -1px var(--poker-rule);
  }
  html[data-poker-glass] .unKlVG_hero { color: #dac9b2; }
  html[data-poker-glass] .Dc7zOa_header {
    background: var(--poker-bar);
    backdrop-filter: blur(8px);
    box-shadow: inset 0 -1px var(--poker-rule);
  }

  /* Float the welcome-page controls over the artwork; session headers
     with conversation titles or tabs keep their normal layout. */
  html[data-poker-glass] .Dc7zOa_root[data-phase="hero"] .Dc7zOa_header {
    position: absolute;
    inset: 0 0 auto;
    z-index: 3;
    background: transparent;
    backdrop-filter: none;
    border-bottom: 0;
    box-shadow: none;
    pointer-events: none;
  }
  html[data-poker-glass] .Dc7zOa_root[data-phase="hero"] .Dc7zOa_header :is(button, [role="button"], [role="tab"]) {
    pointer-events: auto;
    background: var(--poker-chip);
  }

  /* Set native tokens on the translucent controls. Other pages and popovers
     rendered outside these regions keep their own theme and focus behavior. */
  html[data-poker-glass] :is(.BynINW_sidebarCol, [data-windows-menu], .BynINW_leadingSeat, .Dc7zOa_header, .Hqq-bq_headline,
      .Dc7zOa_heroWorkspaceRow, [data-composer-card], [data-chat-node-key],
      [data-step-process], [data-composer-stats]) {
    --dsw-alias-label-primary: var(--poker-text);
    --dsw-alias-label-primary-dimmed: #ece5f1;
    --dsw-alias-label-primary-bluish: #e5dcff;
    --dsw-alias-label-secondary: var(--poker-muted);
    --dsw-alias-label-tertiary: #d5cddd;
    --dsw-alias-label-caption: #d5cada;
    --dsw-alias-label-dimmed: #c7bbd2;
    --dsw-alias-label-primary-inverted: #241d34;
    --dsw-alias-interactive-bg-hover: rgb(240 223 255 / 16%);
    --dsw-alias-interactive-bg-hover-solid: #42384e;
    --dsw-alias-border-l2: var(--poker-rule);
    --dsw-alias-border-l3: var(--poker-rule);
    --dsw-alias-button-elevated-fill: rgb(252 226 255 / 13%);
    --dsw-alias-button-floating-fill: #393047;
    --dsw-alias-button-floating-hover: #50435f;
    --dsw-specific-input-major: var(--poker-card);
    --dsw-specific-selector: #433850;
    --dsw-specific-menu: #242035;
    --dsw-specific-bubble: var(--poker-chip);
    --dsw-alias-bg-base: #211c31;
    --dsw-specific-sidebar-fill: transparent;
    color: var(--poker-text);
  }
  html[data-poker-glass] [data-composer-card] {
    background: var(--poker-card) !important;
    box-shadow: inset 0 0 0 1px var(--poker-rule), 0 5px 22px #0c081e42;
    backdrop-filter: blur(14px);
    color-scheme: dark;
  }
  html[data-poker-glass] :is(.Dc7zOa_heroWorkspaceRow > *,
      [data-composer-stats]) {
    border-radius: 12px;
    background: var(--poker-chip);
    backdrop-filter: blur(7px);
  }
  html[data-poker-glass] .Hqq-bq_headline {
    align-self: center;
    max-width: 100%;
    text-shadow: 0 1px 3px #10091d, 0 0 5px #10091d;
  }
  html[data-poker-glass] .Hqq-bq_fish {
    filter: drop-shadow(0 1px 2px #10091d);
  }
  html[data-poker-glass] .Hqq-bq_previewBadge {
    background: transparent;
    border: none;
    padding-inline: 0;
    color: inherit;
  }
  html[data-poker-glass] [data-chat-node-key]:not([data-chat-flow-kind="input-message"]):not(:empty),
  html[data-poker-glass] [data-step-process]:not(:empty) {
    padding-inline: clamp(8px, 1.1vw, 16px);
    border-radius: 12px;
    background: var(--poker-card);
    backdrop-filter: blur(7px);
    overflow-wrap: anywhere;
  }
  html[data-poker-glass] [data-step-process] [data-chat-node-key] {
    background: transparent !important;
    backdrop-filter: none !important;
  }
  html[data-poker-glass] .cJsG2q_bubble {
    box-shadow: inset 0 0 0 1px var(--poker-rule);
    backdrop-filter: blur(7px);
  }
  @media (max-width: 760px) {
    html[data-poker-glass] { --poker-rail: rgb(22 19 39 / 89%); }
    html[data-poker-glass] [data-composer-card] { backdrop-filter: blur(8px); }
  }
}

      @media (forced-colors: active) { .dsh-poker-wallpaper { display: none; } }
    `;

    function apply(ctx) {
      ctx.effect(() => {
        const style = document.createElement("style");
        style.textContent = css;
        document.head.append(style);

        const layer = document.createElement("div");
        layer.className = layerClass;
        layer.setAttribute("aria-hidden", "true");
        const video = document.createElement("video");
        video.muted = true;
        video.defaultMuted = true;
        video.loop = true;
        video.playsInline = true;
        video.disablePictureInPicture = true;
        video.preload = "none";
        layer.append(video);

        const reduced = matchMedia("(prefers-reduced-motion: reduce)");
        const forcedColors = matchMedia("(forced-colors: active)");
        const controller = new AbortController();
        const objectUrls = [];
        const root = document.documentElement;
        let fetchingLoop = false;
        let fetchingPoster = false;

        async function loadAsset(route) {
          // Desktop transports these app-relative requests through its fetch bridge.
          const response = await fetch("api/dsh-video-skin." + route, { signal: controller.signal });
          if (!response.ok) throw new Error("DSH wallpaper " + route + " HTTP " + response.status);
          const blob = await response.blob();
          if (controller.signal.aborted) return;
          const url = URL.createObjectURL(blob);
          objectUrls.push(url);
          return url;
        }

        function visible() {
          return layer.isConnected && !document.hidden && !forcedColors.matches;
        }

        async function syncPlayback() {
          if (!visible() || reduced.matches) video.pause();
          if (!visible()) return;
          // A failed movie can still show its poster, and reduced-motion users
          // only need the still. Release both Blob URLs when Cordis unloads us.
          if (!video.poster && !fetchingPoster) {
            fetchingPoster = true;
            loadAsset("poster").then(url => {
              if (url) {
                video.poster = url;
                root.style.setProperty("--poker-poster", "url(" + url + ")");
                root.dataset.pokerGlass = "";
              }
            }).catch(reportFailure).finally(() => { fetchingPoster = false; });
          }
          if (reduced.matches || fetchingLoop) return;
          try {
            if (!video.getAttribute("src")) {
              fetchingLoop = true;
              const url = await loadAsset("loop");
              if (!url) return;
              video.src = url;
            }
            if (visible() && !reduced.matches) {
              await video.play();
              if (!controller.signal.aborted) root.dataset.pokerGlass = "";
            }
          } catch (error) {
            // play() may be cancelled by hiding the app during buffering.
            if (error.name !== "NotAllowedError") reportFailure(error);
          } finally {
            fetchingLoop = false;
          }
        }

        function reportFailure(error) {
          if (!controller.signal.aborted && error.name !== "AbortError") {
            console.warn("[dsh-video-skin]", error.message);
          }
        }

        const fullscreen = matchMedia("(display-mode: fullscreen)");
        let stage;
        function mountStage() {
          // Electron reports native fullscreen on <html>. On Windows,
          // maximized frames also span the monitor's available work area.
          const maximized = window.innerWidth >= screen.availWidth * 0.97
            && window.innerHeight >= screen.availHeight * 0.94;
          const wholeWindow = root.hasAttribute("data-fullscreen") || fullscreen.matches
            || document.fullscreenElement === root || maximized;
          const center = document.querySelector(".BynINW_centerCol");
          const chat = (center || document).querySelector(
            '[data-phase] > [data-conversation-content][data-conversation-region="chat"]'
          );
          // The chat body starts below its header and ends before the dock.
          // Using its native bounds also tracks sidebar dragging automatically.
          const next = wholeWindow ? chat || center : center || chat;
          layer.dataset.pokerFit = wholeWindow ? "whole" : "crop";
          if (stage === next && layer.parentNode === next) return;
          if (stage) delete stage.dataset.pokerStage;
          stage = next;
          if (stage) {
            stage.dataset.pokerStage = "";
            stage.prepend(layer);
          } else {
            layer.remove();
          }
          syncPlayback();
        }
        const mutations = new MutationObserver(mountStage);
        mutations.observe(document.body, {childList: true, subtree: true});
        mutations.observe(root, {attributes: true, attributeFilter: ["data-fullscreen"]});
        window.addEventListener("resize", mountStage);
        document.addEventListener("fullscreenchange", mountStage);
        fullscreen.addEventListener("change", mountStage);
        mountStage();
        document.addEventListener("visibilitychange", syncPlayback);
        reduced.addEventListener("change", syncPlayback);
        forcedColors.addEventListener("change", syncPlayback);
        syncPlayback();
        return () => {
          controller.abort();
          mutations.disconnect();
          window.removeEventListener("resize", mountStage);
          document.removeEventListener("fullscreenchange", mountStage);
          fullscreen.removeEventListener("change", mountStage);
          if (stage) delete stage.dataset.pokerStage;
          delete root.dataset.pokerGlass;
          root.style.removeProperty("--poker-poster");
          document.removeEventListener("visibilitychange", syncPlayback);
          reduced.removeEventListener("change", syncPlayback);
          forcedColors.removeEventListener("change", syncPlayback);
          video.pause();
          video.removeAttribute("src");
          video.removeAttribute("poster");
          video.load();
          layer.remove();
          style.remove();
          for (const url of objectUrls) URL.revokeObjectURL(url);
        };
      });
    }

    return { apply };
  },
});
