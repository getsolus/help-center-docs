---
title: Dux Desktop
---

[Dux Desktop](https://duxlabs.dev) is a modern desktop for Wayland, supporting several Wayland compositors, and providing a unified experience for all of your applications.

Dux offers a shell, and other applications for a full desktop experience:

- [Dux Calendar](https://duxlabs.dev/docs/dcal/): A desktop calendar.
- [Dux Files](https://duxlabs.dev/docs/dfiles/): A free, open-source file manager.
- [Dux Edit](https://duxlabs.dev/docs/dedit/): A standalone text editor.
- [Dux Greeter](https://duxlabs.dev/docs/dms-greeter/): A `greetd` greeter using the same aesthetics as the Dux Modular Shell lock screen.
- [Dux Icons](https://duxlabs.dev/docs/dicons/): A generated icon theme from your Material colors.

## Installing Dux Desktop

The Dux suite of packages is available in the Solus repository, and can be installed with `eopkg`.

```bash
sudo eopkg install dux-shell
```

To get the complete suite of applications, run:

```bash
sudo eopkg install dux-shell dux-calender dux-edit dux-files dux-greeter dux-icons dux-gop dux-search
```

## Starting Dux Desktop

How you start Dux Desktop varies depending on your choice of compositor. Refer to the upstream documentation [for compositor-specific instructions](https://duxlabs.dev/docs/dms/installation#post-install).

## Greeter setup

Greetd involves a little bit of manual configuration. After installing Dux Greeter, run the following commands to get the greeter configured and synced to your Dux wallpaper and theme.

```bash
dms-greeter enable
dms-greeter sync
```

If you already have a Greetd configuration, Dux will automatically back it up.

## Resources

- [Documentation](https://duxlabs.dev/docs/)
- [Plugins](https://duxlabs.dev/plugins)
