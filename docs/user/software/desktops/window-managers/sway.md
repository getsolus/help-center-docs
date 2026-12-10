---
title: Sway
---

[Sway](https://swaywm.org/) is a Wayland-only tiling window manager.

## Installing Sway

Sway is available in the Solus repository, and can be installed with `eopkg`.

```bash
sudo eopkg install sway
```

To use it as a login session, you'll want to also install `sway-session`.

```bash
sudo eopkg install sway-session
```

### Optional packages

There are a few other packages you can use to create a more complete desktop environment:

- `swaybg`: Desktop background application.
- `swayidle`: Idle management daemon.
- `swaylock`: Lock screen.
- `swaync`: Notification daemon.

## Starting Sway

After installing Sway, you can start it from your display manager, or from a TTY.

```bash
exec sway
```

## Configuration

Refer to the official Sway documentation:

- [Sway documentation](https://swaywm.org/docs/)
- [Sway Wiki](https://github.com/swaywm/sway/wiki)
