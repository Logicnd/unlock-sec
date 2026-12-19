# Browser features every beginner should know

Your browser is the program you use to visit websites, such as Firefox, Brave, Edge, or Vivaldi. It sees almost everything you do online, so its settings matter more than most beginners realise.

This guide explains the core features in plain English. Menu names differ slightly between browsers, but the ideas are the same.

## Profiles and containers

A browser profile is a separate identity inside one browser. Each profile has its own bookmarks, history, saved passwords, extensions, and signed-in accounts.

Why it matters:

- Keep school or work accounts in one profile and personal accounts in another.
- A website in one profile cannot read the cookies (explained below) of another profile.
- If one profile gets cluttered or broken, the other still works.

Containers are a Firefox feature that goes further. A container is a labelled tab group inside one profile, such as Personal, Banking, or Shopping. Cookies are kept separate per container, so a shopping site in one container cannot use its cookies to follow you in another container.

Beginner setup:

1. Create at least two profiles: Personal and Everything Else. In most browsers this is under Settings, then Profiles, or by clicking the profile icon near the top corner.
2. If you use Firefox, try containers for banking and shopping.

## Tracker blocking

A tracker is code a website loads from another company to record what you do, often across many different websites. Trackers build a picture of your interests and habits, mainly to target adverts.

Tracker blocking stops the browser from loading known tracker code. Benefits:

- Less cross-site tracking of your browsing.
- Pages often load faster, because less extra code runs.
- Fewer targeted adverts following you around.

Most modern browsers block some trackers by default. Firefox and Brave block a lot out of the box. Edge blocks some. Chrome blocks the least.

Where to check: Settings, then Privacy and security, then Tracking protection or Shields, depending on the browser. Standard or Balanced is a good beginner level. Strict can break some websites, such as payment pages. If a site breaks, lower the setting for that site only instead of turning protection off everywhere.

## Encrypted DNS (DoH)

DNS is the Domain Name System, the internet's phone book. When you type a website name, your browser asks a DNS server for the matching IP address (the numeric address of the site's server).

Normal DNS questions are sent in plain text. Anyone running the network you are on, and your internet provider, can see which website names you look up, even when the page itself is encrypted.

DoH means DNS over HTTPS. HTTPS is the encrypted connection used by secure websites. DoH sends your DNS questions inside that encryption, so the network sees far less.

Beginner setup:

1. Open Settings, then Privacy and security.
2. Find Secure DNS, DNS over HTTPS, or Encrypted DNS. The name varies.
3. Turn it on. The default provider is fine to start with.

DoH hides your DNS questions from the local network. It does not make you anonymous, and the DNS provider you choose can still see the questions. Pick a provider you trust.

## Cookie and permission controls

A cookie is a small file a website asks your browser to store. Cookies keep you signed in and remember settings. Third-party cookies come from a different company than the site you are visiting, and they are a classic tracking tool.

Controls worth setting:

- Block third-party cookies. Most browsers offer this under Settings, Privacy and security, Cookies. Blocking them rarely breaks normal browsing.
- Clear cookies and site data when you close the browser, if you want a clean start each time. The trade-off is being signed out of websites.
- Review saved passwords. Use the browser's built-in password manager or a dedicated one, and never reuse the same password on different sites.

Permissions are things a website asks your browser for access to, such as your location, camera, microphone, notifications, and downloads. Each permission should be granted on purpose, not by reflex.

Beginner rules:

- Deny notification requests unless you truly want alerts from that site.
- Deny location unless the site genuinely needs it, such as maps or local weather.
- Only allow camera and microphone during a call, and check the browser indicator that shows they are in use.
- Review granted permissions every few months under Settings, Privacy and security, Site settings or Permissions, and remove anything you do not recognise.

## Tab management

Tabs are the open pages along the top of the browser. Each tab uses memory (RAM, the fast short-term memory your PC uses for running programs). Too many tabs make a Windows PC slow.

Habits that help:

- Pin tabs you always need, such as email. Right-click a tab and choose Pin. Pinned tabs shrink to an icon and stay put.
- Use tab groups or workspaces if your browser has them, to separate topics instead of keeping one giant row.
- Bookmark pages you want later, then close the tab. Bookmarks are saved links. Press `Ctrl + D` to bookmark the current page.
- Turn on the browser's memory saver or sleeping tabs feature, if it has one, so unused tabs stop using RAM.
- Close tabs you have finished with. A tidy browser is a faster browser.

## Essential Windows keyboard shortcuts

These work in almost every Windows browser. `Ctrl` is the Control key, bottom left of the keyboard.

| Shortcut | What it does |
| --- | --- |
| `Ctrl + T` | Open a new tab |
| `Ctrl + W` | Close the current tab |
| `Ctrl + Shift + T` | Reopen the last closed tab. Press again for earlier ones |
| `Ctrl + L` | Jump to the address bar, ready to type a website or search |
| `Ctrl + Tab` | Move to the next tab |
| `Ctrl + Shift + Tab` | Move to the previous tab |
| `Ctrl + D` | Bookmark the current page |
| `Ctrl + F` | Find text on the current page |
| `Ctrl + Shift + N` | Open a private window in most browsers. In Firefox it is `Ctrl + Shift + P` |
| `Ctrl + Shift + I` | Open DevTools, explained below |

A private window does not save history or cookies after you close it. It does not hide you from your internet provider, your school or work network, or the websites you visit. It mainly stops the next person on that PC from seeing where you went.

## DevTools

DevTools, short for Developer Tools, is a panel built into the browser for inspecting how a web page works. Open it with `Ctrl + Shift + I`, or right-click a page and choose Inspect.

Beginner-safe things to look at:

- Elements: the page structure. Hovering shows which part of the page each line controls.
- Network: every file the page loaded, including trackers. Reload the page with this tab open and watch how many requests a simple page makes.
- Console: messages and errors from the page's code.

Looking is safe. Do not paste code into the Console because a website or stranger told you to. Pasting unknown code there can hand over your account. This is a common scam, sometimes called self-XSS. If someone tells you to paste something into DevTools to get free items, followers, or money, close the tab.

## Manifest V3 extensions

An extension is a small add-on program that runs inside your browser, such as an advert blocker or password manager. Extensions can see a lot of what you browse, so only install ones you need, from the official store for your browser, with a known publisher.

Manifest V3, often shortened to MV3, is the current ruleset for how extensions are allowed to work in Chromium browsers. Chromium is the open-source base that Chrome, Brave, Edge, and Vivaldi are built on. MV3 limits some older, more powerful ways extensions could watch and change web traffic. That improves safety in some ways, but it also limits how completely advert and tracker blockers can work in Chromium browsers.

Firefox uses its own extension system and still allows more powerful blocking extensions, such as the full version of uBlock Origin. That is one reason privacy-focused beginners are often pointed at Firefox or LibreWolf.

Beginner extension rules:

1. Fewer is better. Every extension is extra code with access to your browsing.
2. Check the permissions before installing. A simple tool should not need to read all your data on all websites.
3. Remove extensions you no longer use.
4. Never install an extension from a random download site or a pop-up telling you to.

## The address bar: check the domain before you type a password

The domain is the website's real name in the address bar, such as `example.com` in `https://example.com/login`. It is the identity of the site. Logos, colours, and page layout can be copied in minutes. The domain cannot be faked in the same way.

HTTPS, shown by a padlock or the word Secure, means the connection between you and that domain is encrypted, so others on the network cannot read it. It does not mean the site is honest. A scam site can have HTTPS and a padlock too.

Beginner rules:

- Before typing a password or card number, read the domain letter by letter. Watch for lookalikes, such as `paypa1.com` with a number 1 instead of the letter l.
- Go to banking and email by typing the address yourself or using your own bookmark, not a link in a message.
- If the browser warns that a connection is not private, stop. Do not click through the warning to reach a sign-in page.

## Downloads: files from the internet

Anything you download can run code on your PC. Treat downloads like this:

- Only download programs from the maker's official website.
- Be suspicious of files ending in `.exe`, `.msi`, `.bat`, or `.scr` that you were not expecting. These are programs, whatever the message calling them documents claims.
- A document that asks you to enable macros, or to paste code somewhere, is a scam pattern. Close it.
- Keep Windows Security on. It scans downloads automatically. Do not turn it off because a website told you to.

## Beginner checklist

- [ ] Two profiles created: Personal and Everything Else
- [ ] Tracker blocking on, at Standard or Balanced
- [ ] Encrypted DNS (DoH) on
- [ ] Third-party cookies blocked
- [ ] Notification and location permissions reviewed
- [ ] `Ctrl + T`, `Ctrl + Shift + T`, `Ctrl + L`, and `Ctrl + Shift + I` practised
- [ ] Extensions reviewed, unused ones removed
- [ ] Domain checked letter by letter before typing any password

## Next

- [Recommended browsers](recommended.md)
- [Tier 0 overview](../README.md)
