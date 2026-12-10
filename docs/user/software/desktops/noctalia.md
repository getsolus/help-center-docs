---
title: Noctalia
---

[Noctalia](https://noctalia.dev/) is a family of native Wayland projects that feel like one desktop.

The full Noctalia experience consists of:

- [Noctalia](https://noctalia.dev/#noctalia): Shell
- [Umbriel](https://noctalia.dev/#umbriel): Wayland compositor
- [Luciole](https://noctalia.dev/#luciole): File manager
- [Greeter](https://noctalia.dev/#greeter): Login screen

## Installing Noctalia

The Noctalia family of packages is available in the Solus repository, and can be installed with `eopkg`.

```bash
sudo eopkg install noctalia luciole noctalia-greeter
```

## Starting Noctalia

How you start Noctalia varies depending on your choice of compositor. Refer to the upstream documentation for [running Noctalia](https://docs.noctalia.dev/noctalia/v5.8.0/getting-started/running-the-shell/).

## Greeter setup

Greetd involves a little bit of manual configuration.

1. Copy the default config to `/etc`.
   ```bash
   sudo cp /usr/share/defaults/greetd/config.toml /etc/greetd/config.toml
   ```
2. Edit the configuration file and merge the following into the existing `[default_session]` section.
   ```bash
   [default_session]
   command = "/usr/bin/noctalia-greeter-session"
   user = "greetd"
   ```
3. Initialize the configuration files, or migrate state from an older installation.
   ```bash
   sudo env GREETER_USER=greetd noctalia-greeter-apply-appearance --setup-system
   ```

## Resources

- [Documentation](https://docs.noctalia.dev)
- [Plugins](https://noctalia.dev/plugins)
