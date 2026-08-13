# Domain Switcher

Domain Switcher is a Chrome extension for quickly switching the current page between a project's local, development, staging, and production environments.

It keeps the current path and query string when changing environments. For example, switching from a staging product page to production opens the equivalent product page on the production domain.

![Domain Switcher popup showing the available environments](screenshot.png)

## Installation

1. Download or clone this repository.
2. Create your local configuration file:

   ```sh
   cp projects-SAMPLE.json projects.json
   ```

3. Edit `projects.json` with your projects and domains. See [Configuration](#configuration) for the expected format.
4. Open `chrome://extensions` in Chrome. On macOS, you can also select **Window → Extensions** from the menu bar.
5. Enable **Developer mode**.
6. Click **Load unpacked** and select this repository's folder.
7. Optionally, pin Domain Switcher to the Chrome toolbar for easier access.

After changing `projects.json`, return to `chrome://extensions` and click the extension's **Reload** button.

## Configuration

The extension reads its project list from `projects.json`. This file is ignored by Git so your domain configuration is not committed to the repository.

Start by copying `projects-SAMPLE.json`, then add one object to the `projects` array for each project:

```json
{
  "projects": [
    {
      "name": "Example Site",
      "color": "#00583d",
      "domains": {
        "local": "https://example-site.local",
        "dev": "https://dev.example.com",
        "staging": "https://staging.example.com",
        "prod": "https://www.example.com"
      }
    }
  ]
}
```

Each project supports these properties:

- `name`: the project name displayed in the extension popup.
- `color`: a CSS color used for the project name and environment buttons.
- `domains`: the URLs for the project's four supported environments:
  - `local`
  - `dev`
  - `staging`
  - `prod`

Use complete URLs that include the protocol, such as `https://`. All four environment keys are required by the current interface.

You can configure multiple projects by adding more objects to the `projects` array. The extension identifies the current project by matching the active tab's hostname against the configured domains.

> [!IMPORTANT]
> Do not store passwords, access tokens, API keys, or other secrets in `projects.json`. Use it only for environment URLs and display settings.

## Usage

Once installed, Domain Switcher is available from Chrome's extensions menu. Pin it to the toolbar for quick access. Click the icon to open a popup with the available environment buttons.

1. Open a page whose hostname is configured in `projects.json`.
2. Click the Domain Switcher icon.
3. Select **Local**, **Dev**, **Staging**, or **Production**.

A regular click updates the current tab. Use **Ctrl+click** on Windows or Linux, or **Command+click** on macOS, to open the selected environment in a new tab.

The extension preserves the current URL path and query string when switching. URL fragments such as `#section` are not currently preserved.

If the current hostname does not match a configured project, the popup displays **Unsupported Domain** and disables the environment buttons.

## Current limitations

- Each project uses four fixed environments: local, dev, staging, and production.
- Environment URLs cannot currently be managed through the extension interface; edit `projects.json` directly.
- Matching uses the hostname. If multiple projects use the same hostname, the first matching project is selected.
- URL fragments are not preserved when switching environments.
- The extension is installed manually and is not currently distributed through the Chrome Web Store.

## Permissions and privacy

The extension requests Chrome's `activeTab` and `tabs` permissions. These permissions allow it to read the active tab's URL, replace that tab's URL, or open the selected environment in a new tab.

Your `projects.json` file remains in your local copy and is excluded from Git by the repository's `.gitignore`. Before publishing changes, you can verify that it is ignored with:

```sh
git check-ignore -v projects.json
```

## Contributing

Contributions are welcome. If you want to improve the extension, fork the repository, create a branch, and open a pull request with a clear description of the change.

Support for projects with a flexible number of environment buttons and domains is a planned improvement and a welcome contribution.
