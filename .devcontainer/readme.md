# setting up claude after container run:

## After building, connect Claude's browser once, in the container terminal:

The `postCreateCommand` in `devcontainer.json` runs once, after the container is first created or rebuilt. It does the following, in order, and stops at the first step that fails:

1. **Registers Claude's browser.**

   ```sh
   claude mcp add --scope user playwright -- playwright-mcp --browser firefox --headless
   ```

   Connects Claude Code to the Playwright MCP server that is built into the image, so Claude can open pages in a headless Firefox. The setting is lost on every rebuild, which is why it runs here.

2. **Installs the frontend's dependencies.** In `ilmo-frontend`:

   ```sh
   pnpm install --frozen-lockfile
   ```

   Installs exactly the versions in `pnpm-lock.yaml`. If `package.json` and the lockfile disagree, the install fails instead of changing the lockfile.

3. **Installs the frontend's test browser.**

   ```sh
   pnpm exec playwright install firefox
   ```

   Downloads the Firefox build that matches the frontend's `@playwright/test` version. Claude's browser uses a separate Firefox build, so updating one never breaks the other.

4. **Installs the backend's dependencies.** This is the same locked install as step 2, run in `riski-ilmo-backend`.

5. **Generates the Prisma client.**

   ```sh
   pnpm exec prisma generate
   ```

   Builds the database client into `src/generated/prisma`. The backend can't compile or run its tests without it.

If you change a dependency, run `pnpm install` yourself in that project and commit the updated `pnpm-lock.yaml`.

## Reducing RAM use

On Windows, Task Manager shows the memory of the whole WSL2 virtual machine (`VmmemWSL` or `Vmmem`), not just this container. That number includes Linux's file cache, which grows after rebuilds and installs and is slow to be given back to Windows. So 5-6 GB in Task Manager is normal even when the container itself uses under 2 GB.

- **Free it right now:** run `wsl --shutdown` in PowerShell. This stops Docker and every container, so save your work first.

- **Cap it permanently:** create or edit `%USERPROFILE%\.wslconfig`:

  ```ini
  [experimental]
  autoMemoryReclaim=gradual
  ```

  Run `wsl --shutdown` once for the settings to take effect.

- **Check per-container use:** run `docker stats` in a Windows terminal.

## Cleaning up disk space every now and then

Docker keeps old images and build cache from every rebuild. They are stored in a virtual disk file on Windows that grows but never shrinks on its own, so clean it up every few weeks or when your drive gets full.

1. **See what is using space:**

   ```powershell
   docker system df
   ```

2. **Delete unused Docker data:**

   ```powershell
   docker builder prune      # build cache from old rebuilds, usually the biggest
   docker image prune -a     # images no container is using
   ```

   Don't add `--volumes` or run `docker volume prune` unless you mean to. Volumes hold data such as the app's database, and deleted volumes can't be recovered.

3. **Shrink the virtual disk file.** Deleting data frees space inside the disk, but the file on Windows keeps its size until you compact it. Quit Docker Desktop, run `wsl --shutdown`, then in an administrator PowerShell:

   ```powershell
   diskpart
   # inside diskpart:
   select vdisk file="C:\Users\illusive\AppData\Local\Docker\wsl\disk\docker_data.vhdx"
   attach vdisk readonly
   compact vdisk
   detach vdisk
   exit
   ```

   The file's location depends on your Docker Desktop version. Older versions use `...\Docker\wsl\data\ext4.vhdx`. Docker Desktop shows the location under Settings > Resources > Advanced > Disk image location.
