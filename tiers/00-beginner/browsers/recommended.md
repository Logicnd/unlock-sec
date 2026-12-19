# Recommended browsers for Windows beginners

There is no single best browser. There is a best fit for what you care about: privacy by default, ease of use, or customisation.

All four browsers below run on Windows, are free, and are safe choices compared with random download-site browsers. The differences are privacy defaults, features, and feel.

Before the comparison, three terms:

- **Chromium** is the open-source browser engine that Chrome, Brave, Edge, and Vivaldi are built on. Websites are usually tested against it first, so compatibility problems are rare.
- **Telemetry** is usage data a program sends back to its maker, such as crash reports and feature usage. Less telemetry generally means more privacy.
- **Privacy defaults** means how private the browser is before you change any settings. Good defaults matter for beginners, because most people never change them.

## Quick comparison

| Browser | Engine | Privacy defaults | Best for |
| --- | --- | --- | --- |
| Firefox / LibreWolf | Gecko (Mozilla's own) | Strong. LibreWolf is stronger | Privacy and powerful extensions |
| Brave | Chromium | Strong | Chrome-like feel with blocking built in |
| Microsoft Edge | Chromium | Weak to mixed | Zero-effort Windows default |
| Vivaldi | Chromium | Mixed to good | Customisation and power features |

## Firefox and LibreWolf

Firefox is made by Mozilla, a non-profit. It is the main browser that is not built on Chromium, which matters because one company should not control how the whole web works.

LibreWolf is a version of Firefox with privacy settings turned up by default and Mozilla telemetry removed. It is for people who want Firefox's strengths with less setup.

Pros:

- Strong tracker blocking by default.
- Containers, which keep cookies separate per tab group. See [Browser features](features.md).
- Still supports powerful blocking extensions, such as the full uBlock Origin.
- LibreWolf removes telemetry and tightens defaults further.

Trade-offs:

- A small number of websites are built only for Chromium and may look or behave slightly wrong.
- LibreWolf's stricter defaults can occasionally break a site, and you may need to allow something manually.
- Sync and account features are less pushed than in Chrome or Edge, which is good for privacy but means more manual setup.

Best for: beginners who care about privacy and want to learn how browsers really work. Start with Firefox. Move to LibreWolf when the settings in the features guide make sense to you.

## Brave

Brave is built on Chromium, so websites behave as they do in Chrome, and Chrome extensions generally work. Its selling point is blocking adverts and trackers by default, using its built-in Shields.

Pros:

- Strong advert and tracker blocking with no extension needed.
- Familiar Chrome-like layout, so switching is easy.
- Good speed, because blocked adverts and trackers never load.
- Built-in features such as encrypted DNS options and fingerprinting protection. Fingerprinting is tracking you by your device and browser characteristics instead of cookies.

Trade-offs:

- Brave includes extra features many beginners do not need, such as a crypto wallet and a rewards system. You can ignore or disable them.
- As a Chromium browser, its extension blocking is limited by Manifest V3 compared with Firefox.
- Some sites detect Brave's blocking and ask you to turn Shields off. Only do that for sites you trust.

Best for: beginners who want Chrome compatibility and strong blocking without configuring anything.

## Microsoft Edge

Edge comes pre-installed on Windows and is built on Chromium. It is the zero-effort option: it is already there, it updates with Windows, and websites work.

Pros:

- Already installed. Nothing to download.
- Good compatibility and performance on Windows.
- Useful built-in tools, such as PDF reading, split screen, and vertical tabs.
- Sleeping tabs help save memory on weaker PCs.

Trade-offs:

- Privacy defaults are the weakest of the four. Edge is tied to a Microsoft account and sends more telemetry unless you turn settings off.
- Microsoft promotes its own services inside the browser, such as search, shopping, and AI features. Some of this can be disabled, but it takes effort.
- Tracker blocking exists but is not as strong by default as Firefox or Brave.

Best for: beginners who want the simplest start today, or a backup browser for sites that misbehave elsewhere. If Edge is your main browser, work through the [Browser features](features.md) checklist carefully and tighten the settings.

## Vivaldi

Vivaldi is built on Chromium and focuses on customisation. Almost everything about the interface can be changed: tab position, panels, keyboard shortcuts, mouse gestures, and built-in tools such as notes, a calendar, and an email client.

Pros:

- Extremely customisable. You can make it look and behave how you want.
- Powerful tab management, including tab stacking, tiling, and workspaces.
- Built-in tracker and advert blocking.
- Made by a smaller company that positions itself against big-tech tracking.

Trade-offs:

- The amount of options can overwhelm a complete beginner.
- Privacy defaults are decent but not as strict as Brave or LibreWolf.
- As a Chromium browser, Manifest V3 limits extension blocking power.
- Some built-in features duplicate other programs, which adds complexity.

Best for: beginners who like tinkering and want one program that does a lot, once the basics feel comfortable.

## Which one should you pick?

- Want privacy and to learn properly: **Firefox**, then LibreWolf later.
- Want it to just work like Chrome, with blocking: **Brave**.
- Want zero setup today: **Edge**, with settings tightened.
- Want to customise everything: **Vivaldi**.

Pick one as your daily browser. Keep a second installed as a backup for the rare site that breaks. Then apply the checklist in [Browser features](features.md): profiles, tracker blocking, encrypted DNS, cookie controls, and permission review.

Whichever you choose:

1. Download it only from the maker's official website.
2. Keep it updated. Browser updates fix security holes. Check under Settings, then About.
3. Install as few extensions as possible, only from the official store.
4. Use a unique password for every account, stored in a password manager.

## Make it your default browser

Windows decides which browser opens links from other programs. To set yours:

1. Open Settings.
2. Go to Apps, then Default apps.
3. Find your browser in the list, click it, then click Set default.

If links still open in Edge afterwards, repeat the steps. Windows sometimes needs telling twice after an update.

## Keep it updated

Browser updates fix security holes that attackers already know about. Most browsers update themselves, but check once in a while: Settings, then About. If it says an update is ready, restart the browser to apply it. Never turn updates off.

## Next

- [Browser features](features.md)
- [Tier 0 overview](../README.md)
