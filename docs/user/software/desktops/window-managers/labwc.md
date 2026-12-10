---
title: Labwc
---

[Labwc](https://labwc.github.io/) s a [wlroots](https://gitlab.freedesktop.org/wlroots/wlroots)-based window-stacking compositor for Wayland, inspired by [Openbox](http://openbox.org/).

## Installing labwc

Labwc is available in the Solus repository, and can be installed with `eopkg`.

```bash
sudo eopkg install labwc
```

To use it as a login session, you'll want to also install `labwc-session`.

```bash
sudo eopkg install labwc-session
```

## Starting labwc

After installing labwc, you can start it from your display manager, or from a TTY.

```bash
exec labwc
```

## Configuration

Refer to the official labwc documentation:

- [Getting started](https://labwc.github.io/getting-started.html)
- [Configuration manual](https://labwc.github.io/labwc-config.5.html)
