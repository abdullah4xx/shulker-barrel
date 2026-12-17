**English** · [العربية](README.ar.md)

# Shulker Barrel

A Minecraft Java Edition mod (Fabric) that makes the barrel behave like a shulker box: it keeps its items when you break it, and you can open it from your hand.

## What it does

- The barrel keeps its contents when broken, so it drops as an item that still holds everything inside.
- A barrel item stacks to 1.
- Use the barrel item (right-click) while holding it to open a 27-slot menu that holds its contents. Changes are saved back into the item.
- When broken, it also keeps its custom name and lock.

## Requirements

- Minecraft Java Edition **26.2** (Java 25 or newer)
- [Fabric Loader](https://fabricmc.net/use/installer/) 0.19.5 or newer
- [Fabric API](https://modrinth.com/mod/fabric-api) 0.161.0+26.2

## Install

1. Install Fabric Loader for Minecraft 26.2.
2. Put Fabric API and `shulkerbarrel-1.0.0.jar` (from [`docs/downloads/`](docs/downloads)) in your `mods` folder.
3. Start the game.

## Build from source

```bash
./gradlew build
```

The jar is created in `build/libs/`. A GitHub Actions workflow builds it too.

## Project page

The `docs/` folder holds a small bilingual (Arabic / English) project page with a 3D model of the barrel.

## License

CC0-1.0 (public domain). See [LICENSE](LICENSE).
